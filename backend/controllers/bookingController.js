const { sequelize, Booking, BookingDetail, Showtime, Seat, Movie, Room, Cinema, Promotion } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

const MAX_DEADLOCK_RETRIES = 3;

const isDeadlockError = (err) =>
  err.original?.code === 'ER_LOCK_DEADLOCK' || /Deadlock/i.test(err.message || '');

const runBookingTransaction = async (showtimeId, seatIds, userId, promotionId) =>
  sequelize.transaction(async (t) => {
    const showtime = await Showtime.findByPk(showtimeId, { transaction: t });
    if (!showtime) throw new ApiError(404, 'Showtime not found');

    // Prevent booking a showtime that has already started/passed.
    const showDateTime = new Date(`${showtime.show_date}T${showtime.show_time}`);
    if (showDateTime < new Date()) {
      throw new ApiError(400, 'Cannot book a showtime that has already started');
    }

    // Fast-path check; the UNIQUE(showtime_id, seat_id) constraint on
    // booking_details is the actual source of truth under concurrency
    // (caught below), since row-locking an empty range here would just
    // trade this race for InnoDB gap-lock deadlocks between concurrent
    // bookers of the same seat.
    const alreadyBooked = await BookingDetail.findAll({
      where: { showtime_id: showtimeId, seat_id: seatIds },
      transaction: t,
    });
    if (alreadyBooked.length > 0) {
      throw new ApiError(409, 'One or more selected seats are already booked');
    }

    const seats = await Seat.findAll({ where: { id: seatIds }, transaction: t });
    if (seats.length !== seatIds.length) throw new ApiError(400, 'Invalid seat selection');
    if (seats.some((seat) => seat.room_id !== showtime.room_id)) {
      throw new ApiError(400, 'Selected seats do not belong to this showtime\'s room');
    }

    let totalPrice = Number(showtime.price) * seats.length;

    let promotion = null;
    if (promotionId) {
      promotion = await Promotion.findByPk(promotionId, { transaction: t });
      if (promotion && promotion.is_active) {
        totalPrice -= (totalPrice * Number(promotion.discount)) / 100;
      }
    }

    const booking = await Booking.create(
      { user_id: userId, total_price: totalPrice, status: 'paid', promotion_id: promotion?.id || null },
      { transaction: t }
    );

    const details = seatIds.map((seatId) => ({
      booking_id: booking.id,
      showtime_id: showtimeId,
      seat_id: seatId,
      price: showtime.price,
    }));

    try {
      await BookingDetail.bulkCreate(details, { transaction: t });
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError') {
        throw new ApiError(409, 'One or more selected seats are already booked');
      }
      throw err;
    }

    return booking;
  });

// @desc    Create a booking (simulated payment - marked "paid" immediately)
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { showtimeId, seatIds, promotionId } = req.body;
  const userId = req.user.id;

  let result;
  for (let attempt = 1; ; attempt += 1) {
    try {
      result = await runBookingTransaction(showtimeId, seatIds, userId, promotionId);
      break;
    } catch (err) {
      // Two concurrent bookers of the same seat can deadlock each other in
      // InnoDB; retrying resolves deterministically (one wins, the other
      // now sees the seat as booked and gets the proper 409 above).
      if (isDeadlockError(err) && attempt < MAX_DEADLOCK_RETRIES) continue;
      throw err;
    }
  }

  const fullBooking = await Booking.findByPk(result.id, {
    include: [{ model: BookingDetail, as: 'details', include: [Seat] }],
  });

  res.status(201).json({ success: true, message: 'Booking successful', data: fullBooking });
});

// @desc    Get the logged-in user's bookings (history)
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);

  const { rows, count } = await Booking.findAndCountAll({
    where: { user_id: req.user.id },
    include: [
      {
        model: BookingDetail,
        as: 'details',
        include: [
          Seat,
          {
            model: Showtime,
            include: [
              { model: Movie, attributes: ['id', 'title', 'poster'] },
              { model: Room, include: [{ model: Cinema, attributes: ['id', 'name'] }] },
            ],
          },
        ],
      },
    ],
    order: [['booking_date', 'DESC']],
    limit,
    offset,
    distinct: true,
  });

  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Get all bookings (admin)
// @route   GET /api/bookings
// @access  Private/Admin
const getAllBookings = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const where = {};
  if (req.query.status) where.status = req.query.status;

  const { rows, count } = await Booking.findAndCountAll({
    where,
    include: [{ model: BookingDetail, as: 'details', include: [Seat, Showtime] }],
    order: [['booking_date', 'DESC']],
    limit,
    offset,
    distinct: true,
  });

  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Cancel a booking (only allowed before the showtime starts)
// @route   DELETE /api/bookings/:id
// @access  Private
const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByPk(req.params.id, {
    include: [{ model: BookingDetail, as: 'details', include: [Showtime] }],
  });

  if (!booking) throw new ApiError(404, 'Booking not found');
  if (booking.user_id !== req.user.id && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to cancel this booking');
  }
  if (booking.status === 'cancelled') {
    throw new ApiError(400, 'Booking is already cancelled');
  }

  const firstDetail = booking.details[0];
  if (firstDetail) {
    const { show_date, show_time } = firstDetail.Showtime;
    const showDateTime = new Date(`${show_date}T${show_time}`);
    if (showDateTime < new Date()) {
      throw new ApiError(400, 'Cannot cancel a booking after the showtime has started');
    }
  }

  booking.status = 'cancelled';
  await booking.save();

  res.json({ success: true, message: 'Booking cancelled successfully' });
});

module.exports = { createBooking, getMyBookings, getAllBookings, cancelBooking };
