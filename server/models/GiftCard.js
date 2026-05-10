const mongoose = require('mongoose');

const giftCardSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true },
    value: { type: Number, required: true },
    purchasedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    usedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    expiryDate: { type: Date, required: true },
    isUsed: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: false },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GiftCard', giftCardSchema);
