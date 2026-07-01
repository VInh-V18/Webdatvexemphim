const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { authValidators } = require('../utils/validators');
const { authLimiter } = require('../middleware/rateLimiter');

router.post('/register', authLimiter, authValidators.register, validate, register);
router.post('/login', authLimiter, authValidators.login, validate, login);
router.post('/forgot-password', authLimiter, authValidators.forgotPassword, validate, forgotPassword);
router.post('/reset-password', authLimiter, authValidators.resetPassword, validate, resetPassword);

router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('avatar'), authValidators.updateProfile, validate, updateProfile);
router.put('/change-password', protect, authValidators.changePassword, validate, changePassword);

module.exports = router;
