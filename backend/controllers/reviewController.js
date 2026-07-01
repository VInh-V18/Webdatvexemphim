const { Review, User, Movie } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Create or update the logged-in user's review for a movie
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { movieId, rating, comment } = req.body;

  const [review] = await Review.upsert(
    { user_id: req.user.id, movie_id: movieId, rating, comment },
    { returning: true }
  );

  res.status(201).json({ success: true, message: 'Review submitted', data: review });
});

// @desc    Get all reviews for a movie (with average rating)
// @route   GET /api/reviews/:movieId
// @access  Public
const getReviewsByMovie = asyncHandler(async (req, res) => {
  const reviews = await Review.findAll({
    where: { movie_id: req.params.movieId },
    include: [{ model: User, attributes: ['id', 'fullname', 'avatar'] }],
    order: [['created_at', 'DESC']],
  });

  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  res.json({ success: true, data: { reviews, average: Number(average), total: reviews.length } });
});

// @desc    Get all reviews across all movies (admin moderation)
// @route   GET /api/reviews/admin/all
// @access  Private/Admin
const getAllReviews = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { rows, count } = await Review.findAndCountAll({
    include: [
      { model: User, attributes: ['id', 'fullname', 'email'] },
      { model: Movie, attributes: ['id', 'title'] },
    ],
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });
  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Delete a review (admin moderation)
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findByPk(req.params.id);
  if (!review) throw new ApiError(404, 'Review not found');
  await review.destroy();
  res.json({ success: true, message: 'Review deleted' });
});

module.exports = { createReview, getReviewsByMovie, getAllReviews, deleteReview };
