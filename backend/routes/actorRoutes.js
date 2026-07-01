const express = require('express');
const router = express.Router();
const { getActors, createActor, updateActor, deleteActor } = require('../controllers/actorController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getActors);
router.post('/', protect, admin, upload.single('photo'), createActor);
router.put('/:id', protect, admin, upload.single('photo'), updateActor);
router.delete('/:id', protect, admin, deleteActor);

module.exports = router;
