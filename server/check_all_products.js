const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const Product = require('./models/Product');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkAll = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        let output = "";
        
        const countAll = await Product.countDocuments();
        output += `Total products in DB: ${countAll}\n\n`;

        // Get distinct categories
        const categories = await Product.distinct('category');
        output += `Distinct categories: ${JSON.stringify(categories)}\n\n`;

        // Get distinct subcategories
        const subcategories = await Product.distinct('subcategory');
        output += `Distinct subcategories: ${JSON.stringify(subcategories)}\n\n`;

        // Count for each category and subcategory combination
        output += "Counts by Category/Subcategory:\n";
        const agg = await Product.aggregate([
            { $group: { _id: { category: "$category", subcategory: "$subcategory" }, count: { $sum: 1 } } },
            { $sort: { "_id.category": 1, "_id.subcategory": 1 } }
        ]);

        agg.forEach(item => {
            output += `- Category: "${item._id.category}", Subcategory: "${item._id.subcategory}" => Count: ${item.count}\n`;
        });

        fs.writeFileSync(path.join(__dirname, 'scratch_all_output.txt'), output);
        console.log("Done. Written to scratch_all_output.txt");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkAll();
