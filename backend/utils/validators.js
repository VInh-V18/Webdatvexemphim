const { body, param, query } = require('express-validator');

// Centralized express-validator chains reused across route files.
// Keeping them here avoids duplicating validation rules per route.
const authValidators = {
  register: [
    body('fullname').trim().notEmpty().withMessage('Fullname is required'),
    body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  ],
  login: [
    body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  forgotPassword: [body('email').isEmail().withMessage('A valid email is required')],
  resetPassword: [
    body('token').notEmpty().withMessage('Reset token is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  updateProfile: [
    body('fullname').optional().trim().notEmpty().withMessage('Fullname cannot be empty'),
    body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  ],
  changePassword: [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  ],
};

const movieValidators = {
  create: [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive integer'),
    body('status')
      .optional()
      .isIn(['now_showing', 'coming_soon', 'ended'])
      .withMessage('Invalid status'),
  ],
  id: [param('id').isInt().withMessage('Invalid movie id')],
};

const bookingValidators = {
  create: [
    body('showtimeId').isInt().withMessage('showtimeId is required'),
    body('seatIds').isArray({ min: 1 }).withMessage('At least one seat must be selected'),
  ],
  id: [param('id').isInt().withMessage('Invalid booking id')],
};

const reviewValidators = {
  create: [
    body('movieId').isInt().withMessage('movieId is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').optional().trim(),
  ],
};

const paginationValidators = [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1-100'),
];

module.exports = {
  authValidators,
  movieValidators,
  bookingValidators,
  reviewValidators,
  paginationValidators,
};
