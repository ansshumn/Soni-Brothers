const Review = require('../models/Review');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find()
            .populate('user', 'name email avatar')
            .populate('product', 'name images image')
            .sort({ createdAt: -1 })
            .limit(20);
        res.json({ reviews });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching reviews' });
    }
};

exports.createReview = async (req, res) => {
    try {
        const { name, comment, rating } = req.body;
        
        let userId = null;
        let guestName = name || 'Anonymous';
        
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            try {
                const token = req.headers.authorization.split(' ')[1];
                const decoded = jwt.verify(token, process.env.JWT_SECRET || 'soni_secret_key_12345');
                userId = decoded.id;
            } catch (err) {
                // Token invalid, proceed as guest
            }
        }
        
        const review = new Review({
            user: userId,
            guestName: userId ? undefined : guestName,
            comment,
            rating: rating || 5
        });
        
        await review.save();
        res.status(201).json({ message: 'Review saved successfully', review });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error saving review' });
    }
};
