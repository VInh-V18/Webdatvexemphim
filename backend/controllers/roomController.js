const { Room, Seat, Cinema } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all rooms (optionally filtered by cinema)
// @route   GET /api/rooms
// @access  Private/Admin
const getRooms = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.cinemaId) where.cinema_id = req.query.cinemaId;

  const rooms = await Room.findAll({ where, include: [{ model: Cinema, attributes: ['id', 'name'] }] });
  res.json({ success: true, data: rooms });
});

// @desc    Create a room and optionally auto-generate its seats
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = asyncHandler(async (req, res) => {
  const { cinema_id, name, rows, seatsPerRow } = req.body;

  const room = await Room.create({ cinema_id, name, total_seats: (rows || 0) * (seatsPerRow || 0) });

  // Auto-generate a seat grid (e.g. rows=5, seatsPerRow=8 => A1..E8)
  if (rows && seatsPerRow) {
    const seatRows = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, rows).split('');
    const seatsToCreate = [];
    seatRows.forEach((rowLetter) => {
      for (let i = 1; i <= seatsPerRow; i += 1) {
        seatsToCreate.push({ room_id: room.id, seat_number: `${rowLetter}${i}`, seat_type: 'standard' });
      }
    });
    await Seat.bulkCreate(seatsToCreate);
  }

  res.status(201).json({ success: true, data: room });
});

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByPk(req.params.id);
  if (!room) throw new ApiError(404, 'Room not found');

  ['cinema_id', 'name', 'total_seats'].forEach((field) => {
    if (req.body[field] !== undefined) room[field] = req.body[field];
  });
  await room.save();

  res.json({ success: true, data: room });
});

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByPk(req.params.id);
  if (!room) throw new ApiError(404, 'Room not found');
  await room.destroy();
  res.json({ success: true, message: 'Room deleted' });
});

module.exports = { getRooms, createRoom, updateRoom, deleteRoom };
