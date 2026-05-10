const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('./models/Product');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkSilver = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const silver = await Product.find({ category: 'Silver' });
        console.log(`Found ${silver.length} silver products.`);
        silver.forEach(p => console.log(`${p.name}: ${p.price}`));
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkSilver();
