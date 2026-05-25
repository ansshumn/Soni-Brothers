const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    guestName: { type: String },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: false },
    rating: { type: Number, required: false, min: 1, max: 5, default: 5 },
    comment: { type: String, required: true },
    images: [String],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', reviewSchema);
