const { Genre } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all genres
// @route   GET /api/genres
// @access  Public
const getGenres = asyncHandler(async (req, res) => {
  const genres = await Genre.findAll({ order: [['name', 'ASC']] });
  res.json({ success: true, data: genres });
});

// @desc    Create a genre
// @route   POST /api/genres
// @access  Private/Admin
const createGenre = asyncHandler(async (req, res) => {
  const genre = await Genre.create({ name: req.body.name });
  res.status(201).json({ success: true, data: genre });
});

// @desc    Update a genre
// @route   PUT /api/genres/:id
// @access  Private/Admin
const updateGenre = asyncHandler(async (req, res) => {
  const genre = await Genre.findByPk(req.params.id);
  if (!genre) throw new ApiError(404, 'Genre not found');
  genre.name = req.body.name ?? genre.name;
  await genre.save();
  res.json({ success: true, data: genre });
});

// @desc    Delete a genre
// @route   DELETE /api/genres/:id
// @access  Private/Admin
const deleteGenre = asyncHandler(async (req, res) => {
  const genre = await Genre.findByPk(req.params.id);
  if (!genre) throw new ApiError(404, 'Genre not found');
  await genre.destroy();
  res.json({ success: true, message: 'Genre deleted' });
});

module.exports = { getGenres, createGenre, updateGenre, deleteGenre };
