const Review = require('../models/Review');

exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find()
            .populate('user', 'name')
            .populate('product', 'name images image')
            .sort({ createdAt: -1 })
            .limit(3);
        res.json({ reviews });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching reviews' });
    }
};
