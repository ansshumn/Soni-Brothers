const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const Product = require('./models/Product');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkMaysha = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        let output = "";
        
        const countAll = await Product.countDocuments();
        output += `Total products in DB: ${countAll}\n`;

        const mayshaSubcatCount = await Product.countDocuments({ subcategory: 'Maysha 92.5 Premium Silver' });
        output += `Products with subcategory 'Maysha 92.5 Premium Silver': ${mayshaSubcatCount}\n`;
        
        const mayshaProducts = await Product.find({ subcategory: 'Maysha 92.5 Premium Silver' });
        mayshaProducts.forEach(p => {
            output += `- Name: "${p.name}", Price: ${p.price}, Images: ${JSON.stringify(p.images)}\n`;
        });
        
        // Also list all distinct subcategories under category 'Silver'
        const silverSubcats = await Product.distinct('subcategory', { category: 'Silver' });
        output += `Distinct subcategories under Silver: ${JSON.stringify(silverSubcats)}\n`;

        fs.writeFileSync(path.join(__dirname, 'scratch_output.txt'), output);
        console.log("Done. Written to scratch_output.txt");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkMaysha();
