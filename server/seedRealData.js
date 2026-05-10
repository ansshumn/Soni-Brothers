const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Product = require('./models/Product');

// Define Gold Categories (10 categories * 5 products = 50 items)
const goldSubcategories = [
    'Necklaces', 'Rings', 'NosePins',
    'Kadas', 'Bracelets', 'Mangalsutras',
    'Bangles', 'Earrings', 'Pendants', 'Chains'
];

const generateGoldProducts = () => {
    const products = [];
    goldSubcategories.forEach(sub => {
        const prefix = sub.toLowerCase().includes('necklace') ? 'gold_necklace' :
            sub.toLowerCase().includes('ring') ? 'gold_ring' :
                sub.toLowerCase().includes('nose') ? 'gold_nosepin' :
                    sub.toLowerCase().includes('kada') ? 'gold_kada' :
                        sub.toLowerCase().includes('bracelet') ? 'gold_bracelet' :
                            sub.toLowerCase().includes('mangalsutra') ? 'gold_mangalsutra' :
                                sub.toLowerCase().includes('bangle') ? 'gold_bangle' :
                                    sub.toLowerCase().includes('earring') ? 'gold_earring' :
                                        sub.toLowerCase().includes('pendant') ? 'gold_pendant' : 'gold_chain';

        for (let i = 1; i <= 5; i++) {
            products.push({
                name: `${sub === 'NosePins' ? 'Nose Pin' : sub === 'Mangalsutras' ? 'Mangalsutra' : sub} ${i}`,
                description: `A stunning 22K gold piece from our ${sub} collection. Fine craftsmanship.`,
                price: 45000 + (i * 10000),
                images: [`/images/${prefix}_${i}.jpg`],
                category: 'Gold',
                subcategory: sub,
                metal: '22K Gold',
                weight: 8 + (i * 2),
                stock: 12 + i,
                isAvailable: true
            });
        }
    });
    return products;
};

// Define Silver Categories
const silverSubcategories = [
    { name: 'Necklaces', prefix: 'silver_necklace' },
    { name: 'Earrings', prefix: 'silver_earing' },
    { name: 'Rings', prefix: 'silver_ring' },
    { name: 'Bangles', prefix: 'silver_bangle' },
    { name: 'Anklets', prefix: 'silver_anklet' },
    { name: 'Articles', prefix: 'silver_pooja' } // Articles category for Pooja items
];

const generateSilverProducts = () => {
    const products = [];
    silverSubcategories.forEach(sub => {
        for (let i = 1; i <= 5; i++) {
            products.push({
                name: `Silver ${sub.name.slice(0, -1)} ${i}`,
                description: `Premium 925 sterling silver ${sub.name.toLowerCase()} for daily elegance and special occasions.`,
                price: sub.name === 'Articles' ? 3000 + (i * 1000) : 499 + (i * 500),
                images: [`/images/${sub.prefix}_${i}.jpg`],
                category: 'Silver',
                subcategory: sub.name,
                metal: '925 Silver',
                weight: sub.name === 'Anklets' ? 15 + (i * 5) : 10 + (i * 2),
                stock: 20 + i,
                isAvailable: true
            });
        }
    });
    return products;
};

// Define 1 Gram Gold Categories
const generateOneGramProducts = () => {
    const products = [];

    // 1. Heavy Bridal Chokers (5 individual products)
    for (let i = 1; i <= 5; i++) {
        products.push({
            name: `Royal Heritage Heavy Bridal Choker Vol. ${i}`,
            description: `A stunning 1 Gram Gold plated heavy bridal choker set with traditional antique finish. Piece ${i} from our exclusive heritage collection.`,
            price: 8500 + (i * 1000),
            images: [
                `/images/onegram_heavy_bridal_choker_0${i}.jpg`,
                '/images/onegram_heavy_bridal_choker_01.jpg',
                '/images/onegram_heavy_bridal_choker_02.jpg',
                '/images/onegram_heavy_bridal_choker_03.jpg',
                '/images/onegram_heavy_bridal_choker_04.jpg',
                '/images/onegram_heavy_bridal_choker_05.jpg'
            ].filter((img, index, self) => self.indexOf(img) === index), // Unique images, current one first
            category: '1Gram',
            subcategory: 'Heavy Bridal Chokers',
            metal: 'Brass with 1 Gram Gold Polish',
            weight: 120 + (i * 5),
            stock: 5,
            isAvailable: true,
            isFeatured: i === 1,
            isSpotlight: i === 1
        });
    }

    // 2. Long Haram Necklaces (5 individual products)
    for (let i = 1; i <= 5; i++) {
        products.push({
            name: `Traditional Royal Long Haram Vol. ${i}`,
            description: `Exquisite 1 Gram Gold long haram necklace set with premium antique finish. Piece ${i} from our royal collection.`,
            price: 12500 + (i * 1200),
            images: [
                `/images/onegram_long_haram_0${i}.jpg`,
                '/images/onegram_long_haram_01.jpg',
                '/images/onegram_long_haram_02.jpg',
                '/images/onegram_long_haram_03.jpg',
                '/images/onegram_long_haram_04.jpg',
                '/images/onegram_long_haram_05.jpg'
            ].filter((img, index, self) => self.indexOf(img) === index),
            category: '1Gram',
            subcategory: 'Long Haram Necklaces',
            metal: '1 Gram Gold Plated',
            weight: 85 + (i * 8),
            stock: 8,
            isAvailable: true,
            isFeatured: i === 1
        });
    }

    const otherSubcategories = [
        { name: 'Matt Finish Sets', imagePrefix: 'onegram_matt_finish' },
        { name: 'Daily Wear Bangles', imagePrefix: 'onegram_daily_bangles' },
        { name: 'Temple Design Sets', imagePrefix: 'onegram_temple_set' },
        { name: 'Antique Finish Jhumkas', imagePrefix: 'onegram_antique_jhumka' },
        { name: 'CZ Diamond Finish', imagePrefix: 'onegram_cz_diamond' }
    ];

    otherSubcategories.forEach(sub => {
        for (let i = 1; i <= 5; i++) {
            products.push({
                name: `1 Gram Gold ${sub.name.slice(0, -1)} Vol. ${i}`,
                description: `Exquisite 1 gram gold ${sub.name.toLowerCase()} featuring traditional craftsmanship and a long-lasting premium polish. Piece ${i} from our collection.`,
                price: 3500 + (i * 1200),
                images: [
                    `/images/${sub.imagePrefix}_0${i}.jpg`,
                    `/images/${sub.imagePrefix}_01.jpg`,
                    `/images/${sub.imagePrefix}_02.jpg`,
                    `/images/${sub.imagePrefix}_03.jpg`,
                    `/images/${sub.imagePrefix}_04.jpg`,
                    `/images/${sub.imagePrefix}_05.jpg`
                ].filter((img, index, self) => self.indexOf(img) === index),
                category: '1Gram',
                subcategory: sub.name,
                metal: '1 Gram Gold Plated',
                weight: 15 + (i * 8),
                stock: 15,
                isAvailable: true
            });
        }
    });

    return products;
};

// Define Gifting Categories
const generateGiftingProducts = () => {
    const products = [];
    const giftingSubcategories = [
        { name: 'Her', prefix: 'gifting_for_her' },
        { name: 'Him', prefix: 'gifting_for_him' },
        { name: 'Kids', prefix: 'gifting_for_kids' },
        { name: 'Corporate Gifting', prefix: 'gifting_corporate' }
    ];

    giftingSubcategories.forEach(sub => {
        for (let i = 1; i <= 5; i++) {
            products.push({
                name: `Premium Gift for ${sub.name} Vol. ${i}`,
                description: `A thoughtfully curated gift selection from Soni Brothers for ${sub.name.toLowerCase()}. Comes with premium packaging.`,
                price: 5000 + (i * 2500),
                images: [
                    `/images/${sub.prefix}_0${i}.jpg`,
                    `/images/${sub.prefix}_01.jpg`,
                    `/images/${sub.prefix}_02.jpg`,
                    `/images/${sub.prefix}_03.jpg`,
                    `/images/${sub.prefix}_04.jpg`,
                    `/images/${sub.prefix}_05.jpg`
                ].filter((img, index, self) => self.indexOf(img) === index),
                category: 'Gifting',
                subcategory: sub.name,
                metal: '925 Silver / 18K Gold',
                weight: 10 + (i * 5),
                giftFor: sub.name === 'Corporate Gifting' ? undefined : sub.name,
                stock: 20,
                isAvailable: true
            });
        }
    });

    return products;
};

// Define Gemstone Categories
const generateGemstoneProducts = () => {
    const products = [];
    const gemstoneSubcategories = [
        { name: 'Ruby (Manik)', prefix: 'gemstone_ruby' },
        { name: 'Emerald (Panna)', prefix: 'gemstone_emerald' },
        { name: 'Sapphire (Neelam)', prefix: 'gemstone_sapphire' },
        { name: 'Pearl (Moti)', prefix: 'gemstone_pearl' },
        { name: 'Coral (Moonga)', prefix: 'gemstone_coral' },
        { name: 'Birthstone Rings', prefix: 'gemstone_birthstone_ring' },
        { name: 'Gemstone Necklaces', prefix: 'gemstone_necklace' }
    ];

    gemstoneSubcategories.forEach(sub => {
        for (let i = 1; i <= 5; i++) {
            products.push({
                name: `Natural Certified ${sub.name.replace(/\s*\(.*?\)/, '')} Vol. ${i}`,
                description: `Authentic, lab-certified natural ${sub.name.toLowerCase()} set in premium metal. Carefully curated for astrological and aesthetic benefits.`,
                price: 15000 + (i * 5000),
                images: [
                    `/images/${sub.prefix}_0${i}.jpg`,
                    `/images/${sub.prefix}_01.jpg`,
                    `/images/${sub.prefix}_02.jpg`,
                    `/images/${sub.prefix}_03.jpg`,
                    `/images/${sub.prefix}_04.jpg`,
                    `/images/${sub.prefix}_05.jpg`
                ].filter((img, index, self) => self.indexOf(img) === index),
                category: 'GemStone',
                subcategory: sub.name,
                metal: '18K Gold / 925 Silver',
                weight: 5 + i,
                stock: 10,
                isAvailable: true
            });
        }
    });

    return products;
};

const allProducts = [
    ...generateGoldProducts(),
    ...generateSilverProducts(),
    ...generateGiftingProducts(),
    ...generateOneGramProducts(),
    ...generateGemstoneProducts()
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');
        await Product.deleteMany({});
        console.log('Cleared existing products.');
        await Product.insertMany(allProducts);
        console.log(`\nSuccess! Database Seeded with ${allProducts.length} TOTAL PRODUCTS.`);
        console.log(`- Gold: 50 items`);
        console.log(`- Silver: ${generateSilverProducts().length} items`);
        console.log(`- Gifting: 5 items`);
        console.log(`- 1 Gram Gold: ${generateOneGramProducts().length} items`);
        process.exit();
    } catch (err) {
        console.error('Error seeding DB:', err);
        process.exit(1);
    }
};

seedDB();
