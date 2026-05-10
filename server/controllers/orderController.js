const Order = require('../models/Order');
const GiftCard = require('../models/GiftCard');
const { sendShippingUpdate } = require('../utils/sendEmail');

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Admin
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('user', 'name email')
            .populate('items.product', 'name images')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Admin
const updateOrderStatus = async (req, res) => {
    try {
        const { status, trackingId } = req.body;
        const order = await Order.findById(req.params.id).populate('user', 'name email');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;

        // Example: If shipped, we can send email, if we have trackingId
        if (status === 'shipped') {
            sendShippingUpdate(order.user, order, trackingId || 'N/A');
        }

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (Authenticated Users)
const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress, giftCardCode, discountAmount: clientDiscountAmount } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No items in order' });
        }

        let discountAmount = 0;
        let verifiedGiftCard = null;

        if (giftCardCode) {
            verifiedGiftCard = await GiftCard.findOne({ code: giftCardCode.toUpperCase(), isUsed: false });
            if (!verifiedGiftCard) {
                return res.status(400).json({ message: 'Invalid or expired Gift Card' });
            }
            if (new Date() > verifiedGiftCard.expiryDate) {
                return res.status(400).json({ message: 'Gift Card has expired' });
            }
            discountAmount = verifiedGiftCard.value;
        }

        const order = new Order({
            user: req.user._id,
            items: items.map(item => ({
                product: item.id,
                quantity: item.quantity,
                price: item.price,
                metal: item.metal || 'N/A',
                size: item.size || 'N/A'
            })),
            totalAmount: Number(totalAmount), // This is the final amount after discount
            giftCardUsed: verifiedGiftCard ? verifiedGiftCard.code : null,
            discountAmount: discountAmount,
            shippingAddress: shippingAddress,
            status: 'pending',
            paymentStatus: 'unpaid'
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getOrders, updateOrderStatus, createOrder };
