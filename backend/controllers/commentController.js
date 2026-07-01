const { Comment, User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Post a comment on a movie
// @route   POST /api/comments
// @access  Private
const createComment = asyncHandler(async (req, res) => {
  const { movieId, content } = req.body;
  const comment = await Comment.create({ user_id: req.user.id, movie_id: movieId, content });
  const withUser = await Comment.findByPk(comment.id, { include: [{ model: User, attributes: ['id', 'fullname', 'avatar'] }] });
  res.status(201).json({ success: true, data: withUser });
});

// @desc    Get comments for a movie (paginated)
// @route   GET /api/comments/:movieId
// @access  Public
const getCommentsByMovie = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { rows, count } = await Comment.findAndCountAll({
    where: { movie_id: req.params.movieId },
    include: [{ model: User, attributes: ['id', 'fullname', 'avatar'] }],
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });
  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Get all comments (admin moderation)
// @route   GET /api/comments
// @access  Private/Admin
const getAllComments = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { rows, count } = await Comment.findAndCountAll({
    include: [{ model: User, attributes: ['id', 'fullname', 'email'] }],
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });
  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Delete a comment (admin moderation or own comment)
// @route   DELETE /api/comments/:id
// @access  Private
const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findByPk(req.params.id);
  if (!comment) throw new ApiError(404, 'Comment not found');
  if (comment.user_id !== req.user.id && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to delete this comment');
  }
  await comment.destroy();
  res.json({ success: true, message: 'Comment deleted' });
});

module.exports = { createComment, getCommentsByMovie, getAllComments, deleteComment };
