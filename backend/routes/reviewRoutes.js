const express = require('express');
const router = express.Router();
const { createReview, getReviewsByMovie, getAllReviews, deleteReview } = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { reviewValidators } = require('../utils/validators');

router.post('/', protect, reviewValidators.create, validate, createReview);
router.get('/admin/all', protect, admin, getAllReviews);
router.get('/:movieId', getReviewsByMovie);
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
