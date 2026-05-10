const razorpay = require('../config/razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const GiftCard = require('../models/GiftCard');

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
// @access  Private
const createRazorpayOrder = async (req, res) => {
    const { amount, currency = 'INR', receipt } = req.body;

    try {
        const options = {
            amount: Math.round(amount * 100), // in paise, using Math.round to avoid floating point issues
            currency,
            receipt
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error('Razorpay Order Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Verify Razorpay signature
// @route   POST /api/payment/verify
// @access  Private
const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(sign.toString())
        .digest("hex");

    if (razorpay_signature === expectedSign) {
        // Payment verified
        const order = await Order.findById(orderId);
        if (order) {
            order.paymentStatus = 'paid';
            order.razorpayPaymentId = razorpay_payment_id;
            order.status = 'confirmed';
            await order.save();

            // Mark gift card as used if one was applied
            if (order.giftCardUsed) {
                await GiftCard.findOneAndUpdate(
                    { code: order.giftCardUsed },
                    { isUsed: true, usedBy: order.user }
                );
            }

            return res.status(200).json({ message: "Payment verified successfully" });
        }
        return res.status(404).json({ message: "Order not found" });
    } else {
        return res.status(400).json({ message: "Invalid signature sent!" });
    }
};

module.exports = { createRazorpayOrder, verifyPayment };
