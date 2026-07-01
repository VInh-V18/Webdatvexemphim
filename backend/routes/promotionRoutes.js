const express = require('express');
const router = express.Router();
const { getPromotions, createPromotion, updatePromotion, deletePromotion } = require('../controllers/promotionController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getPromotions);
router.post('/', protect, admin, upload.single('image'), createPromotion);
router.put('/:id', protect, admin, upload.single('image'), updatePromotion);
router.delete('/:id', protect, admin, deletePromotion);

module.exports = router;
