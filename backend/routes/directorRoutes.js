const express = require('express');
const router = express.Router();
const { getDirectors, createDirector, updateDirector, deleteDirector } = require('../controllers/directorController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getDirectors);
router.post('/', protect, admin, upload.single('photo'), createDirector);
router.put('/:id', protect, admin, upload.single('photo'), updateDirector);
router.delete('/:id', protect, admin, deleteDirector);

module.exports = router;
