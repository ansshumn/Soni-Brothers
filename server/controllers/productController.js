const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const { category, subcategory, metal, priceMin, priceMax, search, spotlight, featured, sort, page = 1, limit = 12, giftFor, occasion } = req.query;

        const query = {};

        if (category) query.category = category;
        if (subcategory) query.subcategory = subcategory;
        if (metal) query.metal = metal;
        if (giftFor) query.giftFor = giftFor;
        if (occasion) query.occasion = occasion;
        if (spotlight === 'true') query.isSpotlight = true;
        if (featured === 'true') query.isFeatured = true;
        if (priceMin || priceMax) {
            query.price = {};
            if (priceMin) query.price.$gte = Number(priceMin);
            if (priceMax) query.price.$lte = Number(priceMax);
        }
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const total = await Product.countDocuments(query);

        let productsQuery = Product.find(query);

        if (sort) {
            if (sort === 'priceLow') productsQuery = productsQuery.sort({ price: 1 });
            else if (sort === 'priceHigh') productsQuery = productsQuery.sort({ price: -1 });
            else if (sort === 'newest') productsQuery = productsQuery.sort({ createdAt: -1 });
        }

        const skip = (page - 1) * limit;
        productsQuery = productsQuery.skip(skip).limit(Number(limit));

        const products = await productsQuery;

        res.json({
            products,
            page: Number(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get new arrivals
// @route   GET /api/new-arrivals
// @access  Public
const getNewArrivals = async (req, res) => {
    try {
        const products = await Product.find({ isNewArrival: true }).sort({ createdAt: -1 }).limit(10);
        res.json({ products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

// @desc    Create product (Admin)
// @route   POST /api/products
// @access  Admin
const createProduct = async (req, res) => {
    try {
        const productData = { ...req.body };
    // If image URLs are provided in the request body, use them directly
    if (req.body.images && Array.isArray(req.body.images)) {
        productData.images = req.body.images;
    } else if (req.body.image) {
        productData.images = [req.body.image];
    }
    const product = new Product(productData);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Admin
const updateProduct = async (req, res) => {
    try {
        const updateData = { ...req.body };
    // If image URLs are provided in the request body, use them directly
    if (req.body.images && Array.isArray(req.body.images)) {
        updateData.images = req.body.images;
    } else if (req.body.image) {
        updateData.images = [req.body.image];
    }
    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Admin
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await Product.deleteOne({ _id: product._id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts, getProductById, getNewArrivals, createProduct, updateProduct, deleteProduct };
