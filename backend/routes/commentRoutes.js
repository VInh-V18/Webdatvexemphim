const express = require('express');
const router = express.Router();
const { createComment, getCommentsByMovie, getAllComments, deleteComment } = require('../controllers/commentController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createComment);
router.get('/admin/all', protect, admin, getAllComments);
router.get('/:movieId', getCommentsByMovie);
router.delete('/:id', protect, deleteComment);

module.exports = router;
