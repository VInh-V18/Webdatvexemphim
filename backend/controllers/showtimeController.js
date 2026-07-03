const { Showtime, Movie, Room, Cinema, Seat, BookingDetail } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get showtimes filtered by movie / cinema / date
// @route   GET /api/showtimes
// @access  Public
const getShowtimes = asyncHandler(async (req, res) => {
  const { movieId, cinemaId, date } = req.query;
  const where = {};
  if (movieId) where.movie_id = movieId;
  if (date) where.show_date = date;

  const roomInclude = { model: Room, include: [{ model: Cinema, attributes: ['id', 'name', 'address'] }] };
  if (cinemaId) {
    roomInclude.where = { cinema_id: cinemaId };
    roomInclude.required = true;
  }

  const showtimes = await Showtime.findAll({
    where,
    include: [{ model: Movie, attributes: ['id', 'title', 'poster', 'duration'] }, roomInclude],
    order: [['show_date', 'ASC'], ['show_time', 'ASC']],
  });

  res.json({ success: true, data: showtimes });
});

// @desc    Get a single showtime with its seat map (available vs booked)
// @route   GET /api/showtimes/:id/seats
// @access  Public
const getShowtimeSeats = asyncHandler(async (req, res) => {
  const showtime = await Showtime.findByPk(req.params.id, {
    include: [{ model: Movie, attributes: ['id', 'title'] }, { model: Room }],
  });
  if (!showtime) throw new ApiError(404, 'Showtime not found');

  const seats = await Seat.findAll({ where: { room_id: showtime.room_id }, order: [['seat_number', 'ASC']] });
  const bookedDetails = await BookingDetail.findAll({ where: { showtime_id: showtime.id }, attributes: ['seat_id'] });
  const bookedSeatIds = new Set(bookedDetails.map((d) => d.seat_id));

  const seatMap = seats.map((seat) => ({
    id: seat.id,
    seat_number: seat.seat_number,
    seat_type: seat.seat_type,
    isBooked: bookedSeatIds.has(seat.id),
  }));

  res.json({ success: true, data: { showtime, seats: seatMap } });
});

// @desc    Create a showtime
// @route   POST /api/showtimes
// @access  Private/Admin
const createShowtime = asyncHandler(async (req, res) => {
  const { movie_id, room_id, show_date, show_time, price } = req.body;
  const showtime = await Showtime.create({ movie_id, room_id, show_date, show_time, price });
  res.status(201).json({ success: true, data: showtime });
});

// @desc    Update a showtime
// @route   PUT /api/showtimes/:id
// @access  Private/Admin
const updateShowtime = asyncHandler(async (req, res) => {
  const showtime = await Showtime.findByPk(req.params.id);
  if (!showtime) throw new ApiError(404, 'Showtime not found');

  ['movie_id', 'room_id', 'show_date', 'show_time', 'price'].forEach((field) => {
    if (req.body[field] !== undefined) showtime[field] = req.body[field];
  });
  await showtime.save();

  res.json({ success: true, data: showtime });
});

// @desc    Delete a showtime
// @route   DELETE /api/showtimes/:id
// @access  Private/Admin
const deleteShowtime = asyncHandler(async (req, res) => {
  const showtime = await Showtime.findByPk(req.params.id);
  if (!showtime) throw new ApiError(404, 'Showtime not found');

  // Deleting a showtime cascades to its booking_details, which would
  // silently orphan any already-paid bookings (their total_price still
  // counts toward revenue with no tickets left to show for it).
  const existingBookings = await BookingDetail.count({ where: { showtime_id: showtime.id } });
  if (existingBookings > 0) {
    throw new ApiError(409, 'Cannot delete a showtime that already has bookings');
  }

  await showtime.destroy();
  res.json({ success: true, message: 'Showtime deleted' });
});

module.exports = { getShowtimes, getShowtimeSeats, createShowtime, updateShowtime, deleteShowtime };
