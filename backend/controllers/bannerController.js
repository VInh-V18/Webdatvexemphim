const { Banner } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get active banners
// @route   GET /api/banners
// @access  Public
const getBanners = asyncHandler(async (req, res) => {
  const where = req.query.all === 'true' ? {} : { is_active: true };
  const banners = await Banner.findAll({ where, order: [['created_at', 'DESC']] });
  res.json({ success: true, data: banners });
});

// @desc    Create a banner
// @route   POST /api/banners
// @access  Private/Admin
const createBanner = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'Banner image is required');
  const { title, link, is_active } = req.body;
  const banner = await Banner.create({ title, link, is_active, image: `/uploads/${req.file.filename}` });
  res.status(201).json({ success: true, data: banner });
});

// @desc    Update a banner
// @route   PUT /api/banners/:id
// @access  Private/Admin
const updateBanner = asyncHandler(async (req, res) => {
  const banner = await Banner.findByPk(req.params.id);
  if (!banner) throw new ApiError(404, 'Banner not found');

  ['title', 'link', 'is_active'].forEach((field) => {
    if (req.body[field] !== undefined) banner[field] = req.body[field];
  });
  if (req.file) banner.image = `/uploads/${req.file.filename}`;
  await banner.save();

  res.json({ success: true, data: banner });
});

// @desc    Delete a banner
// @route   DELETE /api/banners/:id
// @access  Private/Admin
const deleteBanner = asyncHandler(async (req, res) => {
  const banner = await Banner.findByPk(req.params.id);
  if (!banner) throw new ApiError(404, 'Banner not found');
  await banner.destroy();
  res.json({ success: true, message: 'Banner deleted' });
});

module.exports = { getBanners, createBanner, updateBanner, deleteBanner };
