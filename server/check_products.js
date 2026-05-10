const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('./models/Product');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const count = await Product.countDocuments({});
        console.log(`Total products: ${count}`);

        const cheapProducts = await Product.find({ price: { $lte: 2999 } });
        console.log(`Total products under 2999: ${cheapProducts.length}`);

        if (cheapProducts.length > 0) {
            console.log('Sample cheap products:');
            cheapProducts.forEach(p => console.log(`- ${p.name}: ${p.price}`));
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkProducts();
