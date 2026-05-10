const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Product = require('./models/Product');

const checkCount = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');
        const count = await Product.countDocuments();
        console.log(`Total Products in DB: ${count}`);

        if (count > 0) {
            const firstProduct = await Product.findOne();
            console.log('First Product:', firstProduct.name, firstProduct.category);

            const categories = await Product.distinct('category');
            console.log('Categories:', categories);
            for (const cat of categories) {
                const catCount = await Product.countDocuments({ category: cat });
                console.log(`- ${cat}: ${catCount}`);
            }
        }

        process.exit();
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

checkCount();
