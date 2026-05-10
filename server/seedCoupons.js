const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Coupon = require('./models/Coupon');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

const coupons = [
    {
        code: 'SAVE10',
        type: 'percentage',
        value: 10,
        minOrder: 999,
        maxDiscount: 500,
        expiryDate: new Date('2026-12-31'),
        active: true,
        title: '10% OFF',
        description: 'Get 10% OFF on orders above ₹999'
    },
    {
        code: 'FLAT500',
        type: 'fixed',
        value: 500,
        minOrder: 4999,
        expiryDate: new Date('2026-12-31'),
        active: true,
        title: 'Flat ₹500 OFF',
        description: 'Flat ₹500 discount on orders above ₹4999'
    },
    {
        code: 'WELCOME50',
        type: 'fixed',
        value: 50,
        minOrder: 499,
        expiryDate: new Date('2026-12-31'),
        active: true,
        firstOrderOnly: true,
        title: 'First Order Offer',
        description: 'Special ₹50 discount on your first order'
    }
];

const seedCoupons = async () => {
    try {
        await connectDB();
        await Coupon.deleteMany({ code: { $in: coupons.map(c => c.code) } });
        await Coupon.insertMany(coupons);
        console.log('Coupons seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding coupons:', error);
        process.exit(1);
    }
};

seedCoupons();
