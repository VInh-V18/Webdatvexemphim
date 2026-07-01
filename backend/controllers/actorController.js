const { Actor } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Get all actors (paginated)
// @route   GET /api/actors
// @access  Public
const getActors = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const { rows, count } = await Actor.findAndCountAll({ order: [['name', 'ASC']], limit, offset });
  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Create an actor
// @route   POST /api/actors
// @access  Private/Admin
const createActor = asyncHandler(async (req, res) => {
  const { name, bio } = req.body;
  const actor = await Actor.create({
    name,
    bio,
    photo: req.file ? `/uploads/${req.file.filename}` : null,
  });
  res.status(201).json({ success: true, data: actor });
});

// @desc    Update an actor
// @route   PUT /api/actors/:id
// @access  Private/Admin
const updateActor = asyncHandler(async (req, res) => {
  const actor = await Actor.findByPk(req.params.id);
  if (!actor) throw new ApiError(404, 'Actor not found');

  actor.name = req.body.name ?? actor.name;
  actor.bio = req.body.bio ?? actor.bio;
  if (req.file) actor.photo = `/uploads/${req.file.filename}`;
  await actor.save();

  res.json({ success: true, data: actor });
});

// @desc    Delete an actor
// @route   DELETE /api/actors/:id
// @access  Private/Admin
const deleteActor = asyncHandler(async (req, res) => {
  const actor = await Actor.findByPk(req.params.id);
  if (!actor) throw new ApiError(404, 'Actor not found');
  await actor.destroy();
  res.json({ success: true, message: 'Actor deleted' });
});

module.exports = { getActors, createActor, updateActor, deleteActor };
