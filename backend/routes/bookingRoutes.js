const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getAllBookings, cancelBooking } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { bookingValidators } = require('../utils/validators');

router.post('/', protect, bookingValidators.create, validate, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/', protect, admin, getAllBookings);
router.delete('/:id', protect, bookingValidators.id, validate, cancelBooking);

module.exports = router;
