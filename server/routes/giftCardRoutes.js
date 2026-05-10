const express = require('express');
const router = express.Router();
const { getGiftCards, createGiftCard, verifyGiftCard, getPublicCoupons } = require('../controllers/giftCardController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', protect, admin, getGiftCards);
router.post('/', protect, admin, createGiftCard);
router.get('/public', getPublicCoupons);
router.post('/verify', verifyGiftCard);

module.exports = router;
