const express = require('express');
const router = express.Router();
const { getGenres, createGenre, updateGenre, deleteGenre } = require('../controllers/genreController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getGenres);
router.post('/', protect, admin, createGenre);
router.put('/:id', protect, admin, updateGenre);
router.delete('/:id', protect, admin, deleteGenre);

module.exports = router;
