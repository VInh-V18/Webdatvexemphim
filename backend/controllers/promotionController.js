const { Promotion } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all active promotions
// @route   GET /api/promotions
// @access  Public
const getPromotions = asyncHandler(async (req, res) => {
  const where = req.query.all === 'true' ? {} : { is_active: true };
  const promotions = await Promotion.findAll({ where, order: [['created_at', 'DESC']] });
  res.json({ success: true, data: promotions });
});

// @desc    Create a promotion
// @route   POST /api/promotions
// @access  Private/Admin
const createPromotion = asyncHandler(async (req, res) => {
  const { title, description, discount, start_date, end_date, is_active } = req.body;
  const promotion = await Promotion.create({
    title,
    description,
    discount,
    start_date: start_date || null,
    end_date: end_date || null,
    is_active,
    image: req.file ? `/uploads/${req.file.filename}` : null,
  });
  res.status(201).json({ success: true, data: promotion });
});

// @desc    Update a promotion
// @route   PUT /api/promotions/:id
// @access  Private/Admin
const updatePromotion = asyncHandler(async (req, res) => {
  const promotion = await Promotion.findByPk(req.params.id);
  if (!promotion) throw new ApiError(404, 'Promotion not found');

  const nullableDateFields = ['start_date', 'end_date'];
  ['title', 'description', 'discount', 'start_date', 'end_date', 'is_active'].forEach((field) => {
    if (req.body[field] !== undefined) {
      promotion[field] = nullableDateFields.includes(field) && req.body[field] === '' ? null : req.body[field];
    }
  });
  if (req.file) promotion.image = `/uploads/${req.file.filename}`;
  await promotion.save();

  res.json({ success: true, data: promotion });
});

// @desc    Delete a promotion
// @route   DELETE /api/promotions/:id
// @access  Private/Admin
const deletePromotion = asyncHandler(async (req, res) => {
  const promotion = await Promotion.findByPk(req.params.id);
  if (!promotion) throw new ApiError(404, 'Promotion not found');
  await promotion.destroy();
  res.json({ success: true, message: 'Promotion deleted' });
});

module.exports = { getPromotions, createPromotion, updatePromotion, deletePromotion };
