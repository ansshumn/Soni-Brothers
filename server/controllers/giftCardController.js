const GiftCard = require('../models/GiftCard');
const crypto = require('crypto');

// @desc    Get all gift cards
// @route   GET /api/giftcards
// @access  Admin
exports.getGiftCards = async (req, res) => {
    try {
        const giftCards = await GiftCard.find({}).sort({ createdAt: -1 });
        res.json(giftCards);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create a new gift card
// @route   POST /api/giftcards
// @access  Admin
exports.createGiftCard = async (req, res) => {
    try {
        const { value, expiryDays, customCode, isPublic, description } = req.body;

        // Use custom code if provided, otherwise generate a random unique code
        const code = customCode || `SONI-${crypto.randomBytes(3).toString('hex').toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + (expiryDays || 30));

        const giftCard = await GiftCard.create({
            code,
            value,
            expiryDate,
            isUsed: false,
            isPublic: isPublic || false,
            description: description || ''
        });

        res.status(201).json(giftCard);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Validate/Verify a gift card (Public)
// @route   POST /api/giftcards/verify
// @access  Public
exports.verifyGiftCard = async (req, res) => {
    try {
        const { code } = req.body;
        const giftCard = await GiftCard.findOne({ code, isUsed: false });

        if (!giftCard) {
            return res.status(404).json({ message: 'Invalid or already used Gift Card' });
        }

        if (new Date() > giftCard.expiryDate) {
            return res.status(400).json({ message: 'Gift Card has expired' });
        }

        res.json({ valid: true, value: giftCard.value });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get all active public coupons
// @route   GET /api/gift-cards/public
// @access  Public
exports.getPublicCoupons = async (req, res) => {
    try {
        const coupons = await GiftCard.find({ 
            isPublic: true, 
            isUsed: false, 
            expiryDate: { $gt: new Date() } 
        }).select('code value description');
        res.json(coupons);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
