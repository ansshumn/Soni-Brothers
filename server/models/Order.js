const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }, // price at time of purchase
    metal: { type: String },
    size: { type: String }
});

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['unpaid', 'paid', 'failed'],
        default: 'unpaid'
    },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    shippingAddress: {
        name: String,
        phone: String,
        street: String,
        city: String,
        state: String,
        pinCode: String
    },
    deliveryDate: { type: Date }, // estimated
    isBespoke: { type: Boolean, default: false },
    bespokeDetails: { type: String },
    giftCardUsed: { type: String },
    discountAmount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

// Indexing
orderSchema.index({ user: 1 });
orderSchema.index({ status: 1 });

module.exports = mongoose.model('Order', orderSchema);
