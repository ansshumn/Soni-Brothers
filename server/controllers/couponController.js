const Coupon = require('../models/Coupon');
const Order = require('../models/Order');
const mongoose = require('mongoose');

// GET /api/coupon/available
exports.getAvailableCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find({ 
            active: true, 
            expiryDate: { $gt: new Date() } 
        }).select('code title description minOrder type value');
        
        res.status(200).json(coupons);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching coupons', error: error.message });
    }
};

// POST /api/coupon/apply
exports.applyCoupon = async (req, res) => {
    try {
        console.log('Incoming Coupon Apply Request:', req.body);
        const { code, cartTotal, userId } = req.body;

        if (!code) {
            return res.status(400).json({ message: 'Coupon code is required' });
        }

        // FALLBACK: If MongoDB is not connected, use manual validation for testing
        if (mongoose.connection.readyState !== 1) {
            console.log('MongoDB not connected, using simulation mode');
            const manualCoupons = [
                { code: 'SAVE10', type: 'percentage', value: 10, minOrder: 999 },
                { code: 'FLAT500', type: 'fixed', value: 500, minOrder: 4999 },
                { code: 'WELCOME50', type: 'fixed', value: 50, minOrder: 499 }
            ];

            const coupon = manualCoupons.find(c => c.code === code.toUpperCase());
            if (!coupon) return res.status(404).json({ message: 'Invalid coupon code (Sim Mode)' });
            
            if (cartTotal < coupon.minOrder) {
                return res.status(400).json({ message: `Min order ₹${coupon.minOrder} required (Sim Mode)` });
            }

            return res.status(200).json({
                message: 'Coupon applied (Simulation Mode)',
                coupon: {
                    code: coupon.code,
                    discountAmount: coupon.type === 'percentage' ? (cartTotal * coupon.value / 100) : coupon.value,
                    type: coupon.type,
                    value: coupon.value
                }
            });
        }

        const coupon = await Coupon.findOne({ code: code.toUpperCase(), active: true });

        if (!coupon) {
            return res.status(404).json({ message: 'Invalid or inactive coupon code' });
        }

        // Check expiry
        if (new Date() > coupon.expiryDate) {
            return res.status(400).json({ message: 'Coupon has expired' });
        }

        // Check min order
        if (cartTotal < coupon.minOrder) {
            return res.status(400).json({ message: `Minimum order amount of ₹${coupon.minOrder} required` });
        }

        // Check usage limit
        if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
            return res.status(400).json({ message: 'Coupon usage limit reached' });
        }

        // Check first order only
        if (coupon.firstOrderOnly) {
            if (!userId) {
                return res.status(401).json({ message: 'Please login to use this coupon' });
            }
            const previousOrders = await Order.countDocuments({ user: userId });
            if (previousOrders > 0) {
                return res.status(400).json({ message: 'This coupon is valid for first order only' });
            }
        }

        // Calculate discount
        let discountAmount = 0;
        if (coupon.type === 'percentage') {
            discountAmount = (cartTotal * coupon.value) / 100;
            if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
                discountAmount = coupon.maxDiscount;
            }
        } else {
            discountAmount = coupon.value;
        }

        res.status(200).json({
            message: 'Coupon applied successfully',
            coupon: {
                code: coupon.code,
                discountAmount,
                type: coupon.type,
                value: coupon.value
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Error applying coupon', error: error.message });
    }
};

// POST /api/coupon/remove
exports.removeCoupon = async (req, res) => {
    try {
        // Since we are not storing applied coupon in DB session for now (stateless API),
        // we just return success. The frontend will clear its state.
        res.status(200).json({ message: 'Coupon removed' });
    } catch (error) {
        res.status(500).json({ message: 'Error removing coupon' });
    }
};
