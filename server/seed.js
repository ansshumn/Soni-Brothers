const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: "The Pearl & Gold Ring",
        description: "Elegant 22K gold ring with a single saltwater pearl.",
        category: "Gold",
        subcategory: "Rings",
        price: 18500,
        metal: "22K Gold",
        weight: 4.2,
        purity: "22K",
        stone: "Pearl",
        stock: 10,
        images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"]
    },
    {
        name: "Gold Ripple Pendant",
        description: "Minimalist ripple design pendant in 22K gold.",
        category: "Gold",
        subcategory: "Pendants",
        price: 24000,
        metal: "22K Gold",
        weight: 5.5,
        purity: "22K",
        stock: 15,
        images: ["https://images.unsplash.com/photo-1599643478518-a78b59d89d3d?w=800&q=80"]
    },
    {
        name: "Polki Drop Earrings",
        description: "Traditional Polki drop earrings with uncut diamonds.",
        category: "Gold",
        subcategory: "Earrings",
        price: 32000,
        metal: "22K Gold",
        weight: 12.0,
        purity: "22K",
        stock: 5,
        images: ["https://images.unsplash.com/photo-1635767790021-9503463a56ef?w=800&q=80"]
    },
    {
        name: "Oxidized Cuff",
        description: "Antique style oxidized silver cuff bracelet.",
        category: "Silver",
        subcategory: "Bracelets",
        price: 12500,
        metal: "925 Silver",
        weight: 45.0,
        purity: "925",
        stock: 20,
        images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"]
    },
    {
        name: "Heart Gold Pendant",
        description: "Love-themed heart pendant for gifting.",
        category: "Gifting",
        subcategory: "Pendants",
        price: 4999,
        metal: "18K Gold",
        weight: 2.1,
        purity: "18K",
        giftFor: "Her",
        occasion: ["Birthday", "Anniversary"],
        stock: 50,
        images: ["https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80"]
    },
    {
        name: "Eternity Diamond Ring",
        description: "925 silver eternity ring with zircon stones.",
        category: "Silver",
        subcategory: "Rings",
        price: 12500,
        metal: "925 Silver",
        weight: 3.5,
        purity: "925",
        stock: 30,
        images: ["https://images.unsplash.com/photo-1603561591411-071c4f703932?w=800&q=80"]
    },
    {
        name: "Gold Mens Chain",
        description: "Classic link chain in 22K gold for men.",
        category: "Gold",
        subcategory: "Chains",
        price: 8500,
        metal: "22K Gold",
        weight: 15.0,
        purity: "22K",
        giftFor: "Him",
        stock: 12,
        images: ["https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?w=800&q=80"]
    },
    {
        name: "Bridal Necklace Set",
        description: "Exquisite bridal necklace set with intricate detailing.",
        category: "Gold",
        subcategory: "Necklaces",
        price: 250000,
        metal: "22K Gold",
        weight: 85.0,
        purity: "22K",
        stock: 2,
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"]
    },
    {
        name: "Platinum Band",
        description: "Sleek and modern platinum wedding band.",
        category: "GemStone",
        subcategory: "Rings",
        price: 45000,
        metal: "etc.",
        weight: 6.0,
        purity: "950 Platinum",
        stock: 8,
        images: ["https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80"]
    },
    {
        name: "Small Gold Studs",
        description: "Daily wear small gold studs for kids.",
        category: "Gifting",
        subcategory: "Earrings",
        price: 1200,
        metal: "18K Gold",
        weight: 0.8,
        purity: "18K",
        giftFor: "Kids",
        occasion: ["Birthday"],
        stock: 100,
        images: ["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80"]
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        // Create Admin
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@sonibrothers.com',
            password: 'Admin@123',
            role: 'admin'
        });
        console.log('Admin created');

        // Create Products
        await Product.insertMany(products);
        console.log('Products seeded');

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
