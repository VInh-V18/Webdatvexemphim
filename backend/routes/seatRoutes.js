const express = require('express');
const router = express.Router();
const { getSeats, createSeat, updateSeat, deleteSeat } = require('../controllers/seatController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', protect, admin, getSeats);
router.post('/', protect, admin, createSeat);
router.put('/:id', protect, admin, updateSeat);
router.delete('/:id', protect, admin, deleteSeat);

module.exports = router;
