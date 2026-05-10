const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Coupon = require('./models/Coupon');

dotenv.config();

const checkCoupons = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const count = await Coupon.countDocuments();
        console.log('Total coupons in DB:', count);
        const coupons = await Coupon.find();
        console.log(JSON.stringify(coupons, null, 2));
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkCoupons();
