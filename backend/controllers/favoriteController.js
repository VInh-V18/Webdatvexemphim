const { Favorite, Movie } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Add a movie to the logged-in user's favorites
// @route   POST /api/favorites
// @access  Private
const addFavorite = asyncHandler(async (req, res) => {
  const { movieId } = req.body;

  const [favorite, created] = await Favorite.findOrCreate({
    where: { user_id: req.user.id, movie_id: movieId },
  });

  if (!created) throw new ApiError(409, 'Movie already in favorites');
  res.status(201).json({ success: true, data: favorite });
});

// @desc    Get the logged-in user's favorite movies
// @route   GET /api/favorites
// @access  Private
const getMyFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.findAll({
    where: { user_id: req.user.id },
    include: [{ model: Movie }],
    order: [['created_at', 'DESC']],
  });
  res.json({ success: true, data: favorites });
});

// @desc    Remove a movie from favorites
// @route   DELETE /api/favorites/:movieId
// @access  Private
const removeFavorite = asyncHandler(async (req, res) => {
  const deleted = await Favorite.destroy({
    where: { user_id: req.user.id, movie_id: req.params.movieId },
  });
  if (!deleted) throw new ApiError(404, 'Favorite not found');
  res.json({ success: true, message: 'Removed from favorites' });
});

module.exports = { addFavorite, getMyFavorites, removeFavorite };
