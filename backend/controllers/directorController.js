const { Director } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Get all directors (paginated)
// @route   GET /api/directors
// @access  Public
const getDirectors = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { rows, count } = await Director.findAndCountAll({ order: [['name', 'ASC']], limit, offset });
  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Create a director
// @route   POST /api/directors
// @access  Private/Admin
const createDirector = asyncHandler(async (req, res) => {
  const { name, bio } = req.body;
  const director = await Director.create({
    name,
    bio,
    photo: req.file ? `/uploads/${req.file.filename}` : null,
  });
  res.status(201).json({ success: true, data: director });
});

// @desc    Update a director
// @route   PUT /api/directors/:id
// @access  Private/Admin
const updateDirector = asyncHandler(async (req, res) => {
  const director = await Director.findByPk(req.params.id);
  if (!director) throw new ApiError(404, 'Director not found');

  director.name = req.body.name ?? director.name;
  director.bio = req.body.bio ?? director.bio;
  if (req.file) director.photo = `/uploads/${req.file.filename}`;
  await director.save();

  res.json({ success: true, data: director });
});

// @desc    Delete a director
// @route   DELETE /api/directors/:id
// @access  Private/Admin
const deleteDirector = asyncHandler(async (req, res) => {
  const director = await Director.findByPk(req.params.id);
  if (!director) throw new ApiError(404, 'Director not found');
  await director.destroy();
  res.json({ success: true, message: 'Director deleted' });
});

module.exports = { getDirectors, createDirector, updateDirector, deleteDirector };
