const express = require('express');
const router = express.Router();
const { addFavorite, getMyFavorites, removeFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addFavorite);
router.get('/', protect, getMyFavorites);
router.delete('/:movieId', protect, removeFavorite);

module.exports = router;
