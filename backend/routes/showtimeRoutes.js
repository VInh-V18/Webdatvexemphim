const express = require('express');
const router = express.Router();
const {
  getShowtimes,
  getShowtimeSeats,
  createShowtime,
  updateShowtime,
  deleteShowtime,
} = require('../controllers/showtimeController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getShowtimes);
router.get('/:id/seats', getShowtimeSeats);
router.post('/', protect, admin, createShowtime);
router.put('/:id', protect, admin, updateShowtime);
router.delete('/:id', protect, admin, deleteShowtime);

module.exports = router;
