const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Generic single image upload, returns the stored file path
// @route   POST /api/upload
// @access  Private/Admin
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'No file uploaded');
  res.status(201).json({ success: true, data: { path: `/uploads/${req.file.filename}` } });
});

module.exports = { uploadImage };
