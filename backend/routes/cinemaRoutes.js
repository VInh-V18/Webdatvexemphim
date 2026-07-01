const express = require('express');
const router = express.Router();
const { getCinemas, getCinemaById, createCinema, updateCinema, deleteCinema } = require('../controllers/cinemaController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getCinemas);
router.get('/:id', getCinemaById);
router.post('/', protect, admin, upload.single('image'), createCinema);
router.put('/:id', protect, admin, upload.single('image'), updateCinema);
router.delete('/:id', protect, admin, deleteCinema);

module.exports = router;
