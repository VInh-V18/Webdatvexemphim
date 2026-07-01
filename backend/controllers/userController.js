const bcrypt = require('bcrypt');
const { User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Get all users (admin, paginated + search)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const { Op } = require('sequelize');
  const { page, limit, offset } = getPagination(req.query);

  const where = {};
  if (req.query.search) {
    where[Op.or] = [
      { fullname: { [Op.like]: `%${req.query.search}%` } },
      { email: { [Op.like]: `%${req.query.search}%` } },
    ];
  }

  const { rows, count } = await User.findAndCountAll({
    where,
    attributes: { exclude: ['password', 'reset_password_token', 'reset_password_expires'] },
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });

  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Get a single user by id
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['password', 'reset_password_token', 'reset_password_expires'] },
  });
  if (!user) throw new ApiError(404, 'User not found');
  res.json({ success: true, data: user });
});

// @desc    Update a user (admin: can change role)
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');

  ['fullname', 'phone', 'role'].forEach((field) => {
    if (req.body[field] !== undefined) user[field] = req.body[field];
  });
  if (req.body.password) {
    user.password = await bcrypt.hash(req.body.password, 10);
  }
  await user.save();

  res.json({ success: true, message: 'User updated', data: { id: user.id, fullname: user.fullname, email: user.email, role: user.role } });
});

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');
  await user.destroy();
  res.json({ success: true, message: 'User deleted' });
});

module.exports = { getUsers, getUserById, updateUser, deleteUser };
