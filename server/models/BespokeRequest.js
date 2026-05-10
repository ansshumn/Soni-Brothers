const mongoose = require('mongoose');

const bespokeRequestSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    metal: { type: String, required: true },
    stone: { type: String },
    size: { type: String },
    engraving: { type: String },
    description: { type: String, required: true },
    referenceImages: [String], // Cloudinary URLs
    budget: { type: Number },
    status: {
        type: String,
        enum: ['pending', 'reviewed', 'in-progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    estimatedDays: { type: Number, default: 14 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BespokeRequest', bespokeRequestSchema);
