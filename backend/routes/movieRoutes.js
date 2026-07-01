const express = require('express');
const router = express.Router();
const { getMovies, getMovieById, createMovie, updateMovie, deleteMovie } = require('../controllers/movieController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const validate = require('../middleware/validateMiddleware');
const { movieValidators } = require('../utils/validators');

router.get('/', getMovies);
router.get('/:id', movieValidators.id, validate, getMovieById);

router.post('/', protect, admin, upload.single('poster'), movieValidators.create, validate, createMovie);
router.put('/:id', protect, admin, upload.single('poster'), movieValidators.id, validate, updateMovie);
router.delete('/:id', protect, admin, movieValidators.id, validate, deleteMovie);

module.exports = router;
