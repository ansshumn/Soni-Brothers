const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: {
        type: String,
        enum: ['Gold', 'Silver', '1Gram', 'GemStone', 'Gifting', 'Wedding', 'ForHer', 'ForHim', 'Dailywear'],
        required: true
    },
    subcategory: {
        type: String,
        required: true
    },
    images: [String], // Cloudinary URLs
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    metal: {
        type: String,
        required: true
    },
    weight: { type: Number }, // in grams
    size: { type: String },
    purity: { type: String },
    stone: { type: String },
    stock: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isSpotlight: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    tags: [String],
    occasion: [String], // e.g., Birthday, Anniversary, Wedding, Festival
    giftFor: { type: String, enum: ['Her', 'Him', 'Kids'] },
    ratings: {
        average: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
    },
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
    bespoke: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

// Indexing
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ subcategory: 1 });

module.exports = mongoose.model('Product', productSchema);
