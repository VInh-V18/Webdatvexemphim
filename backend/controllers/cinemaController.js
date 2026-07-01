const { Cinema, Room } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all cinemas (with their rooms)
// @route   GET /api/cinemas
// @access  Public
const getCinemas = asyncHandler(async (req, res) => {
  const cinemas = await Cinema.findAll({
    include: [{ model: Room, attributes: ['id', 'name', 'total_seats'] }],
    order: [['name', 'ASC']],
  });
  res.json({ success: true, data: cinemas });
});

// @desc    Get a single cinema
// @route   GET /api/cinemas/:id
// @access  Public
const getCinemaById = asyncHandler(async (req, res) => {
  const cinema = await Cinema.findByPk(req.params.id, { include: [{ model: Room }] });
  if (!cinema) throw new ApiError(404, 'Cinema not found');
  res.json({ success: true, data: cinema });
});

// @desc    Create a cinema
// @route   POST /api/cinemas
// @access  Private/Admin
const createCinema = asyncHandler(async (req, res) => {
  const { name, address, hotline } = req.body;
  const cinema = await Cinema.create({
    name,
    address,
    hotline,
    image: req.file ? `/uploads/${req.file.filename}` : null,
  });
  res.status(201).json({ success: true, data: cinema });
});

// @desc    Update a cinema
// @route   PUT /api/cinemas/:id
// @access  Private/Admin
const updateCinema = asyncHandler(async (req, res) => {
  const cinema = await Cinema.findByPk(req.params.id);
  if (!cinema) throw new ApiError(404, 'Cinema not found');

  ['name', 'address', 'hotline'].forEach((field) => {
    if (req.body[field] !== undefined) cinema[field] = req.body[field];
  });
  if (req.file) cinema.image = `/uploads/${req.file.filename}`;
  await cinema.save();

  res.json({ success: true, data: cinema });
});

// @desc    Delete a cinema
// @route   DELETE /api/cinemas/:id
// @access  Private/Admin
const deleteCinema = asyncHandler(async (req, res) => {
  const cinema = await Cinema.findByPk(req.params.id);
  if (!cinema) throw new ApiError(404, 'Cinema not found');
  await cinema.destroy();
  res.json({ success: true, message: 'Cinema deleted' });
});

module.exports = { getCinemas, getCinemaById, createCinema, updateCinema, deleteCinema };
