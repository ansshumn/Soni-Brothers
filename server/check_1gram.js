const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const ProductSchema = new mongoose.Schema({
    name: String,
    category: String,
    subcategory: String,
    images: [String]
}, { collection: 'products' });
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function check() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        const products = await Product.find({ category: /1Gram/i });
        console.log('Found 1Gram products:', JSON.stringify(products, null, 2));
        const allCount = await Product.countDocuments({});
        console.log('Total products:', allCount);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
check();
