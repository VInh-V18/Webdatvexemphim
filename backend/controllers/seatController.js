const { Seat, Room } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all seats for a room
// @route   GET /api/seats?roomId=1
// @access  Private/Admin
const getSeats = asyncHandler(async (req, res) => {
  const { roomId } = req.query;
  if (!roomId) throw new ApiError(400, 'roomId query param is required');

  const seats = await Seat.findAll({ where: { room_id: roomId }, order: [['seat_number', 'ASC']] });
  res.json({ success: true, data: seats });
});

// @desc    Create a single seat
// @route   POST /api/seats
// @access  Private/Admin
const createSeat = asyncHandler(async (req, res) => {
  const { room_id, seat_number, seat_type } = req.body;

  const room = await Room.findByPk(room_id);
  if (!room) throw new ApiError(404, 'Room not found');

  const seat = await Seat.create({ room_id, seat_number, seat_type });
  res.status(201).json({ success: true, data: seat });
});

// @desc    Update a seat
// @route   PUT /api/seats/:id
// @access  Private/Admin
const updateSeat = asyncHandler(async (req, res) => {
  const seat = await Seat.findByPk(req.params.id);
  if (!seat) throw new ApiError(404, 'Seat not found');

  ['seat_number', 'seat_type'].forEach((field) => {
    if (req.body[field] !== undefined) seat[field] = req.body[field];
  });
  await seat.save();

  res.json({ success: true, data: seat });
});

// @desc    Delete a seat
// @route   DELETE /api/seats/:id
// @access  Private/Admin
const deleteSeat = asyncHandler(async (req, res) => {
  const seat = await Seat.findByPk(req.params.id);
  if (!seat) throw new ApiError(404, 'Seat not found');
  await seat.destroy();
  res.json({ success: true, message: 'Seat deleted' });
});

module.exports = { getSeats, createSeat, updateSeat, deleteSeat };
