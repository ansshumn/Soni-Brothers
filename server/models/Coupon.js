const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code: { 
        type: String, 
        required: true, 
        unique: true,
        uppercase: true,
        trim: true
    },
    type: { 
        type: String, 
        enum: ['percentage', 'fixed'], 
        required: true 
    },
    value: { 
        type: Number, 
        required: true 
    },
    minOrder: { 
        type: Number, 
        default: 0 
    },
    maxDiscount: { 
        type: Number 
    },
    expiryDate: { 
        type: Date, 
        required: true 
    },
    active: { 
        type: Boolean, 
        default: true 
    },
    usageLimit: { 
        type: Number, 
        default: null 
    },
    usedCount: { 
        type: Number, 
        default: 0 
    },
    firstOrderOnly: { 
        type: Boolean, 
        default: false 
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Coupon', couponSchema);
