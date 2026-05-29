const BespokeRequest = require('../models/BespokeRequest');
const User = require('../models/User');
const { sendBespokeConfirmation } = require('../utils/sendEmail');

// @desc    Create a bespoke request
// @route   POST /api/bespoke
// @access  Private
const createBespokeRequest = async (req, res) => {
    try {
        const { metal, stone, engraving, description, budget, referenceImages } = req.body;

        if (!metal || !description) {
            return res.status(400).json({ message: 'Metal and description are required' });
        }

        const bespoke = await BespokeRequest.create({
            user: req.user._id,
            metal,
            stone,
            engraving,
            description,
            budget: budget ? Number(budget) : undefined,
            referenceImages: referenceImages || []
        });

        // Send confirmation email
        const user = await User.findById(req.user._id);
        if (user) {
            sendBespokeConfirmation(user, bespoke);
        }

        res.status(201).json({
            message: 'Bespoke request submitted successfully',
            bespoke
        });
    } catch (error) {
        console.error('Bespoke creation error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user's bespoke requests
// @route   GET /api/bespoke/my
// @access  Private
const getMyBespokeRequests = async (req, res) => {
    try {
        const requests = await BespokeRequest.find({ user: req.user._id })
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all bespoke requests (admin)
// @route   GET /api/bespoke/all
// @access  Private/Admin
const getAllBespokeRequests = async (req, res) => {
    try {
        const requests = await BespokeRequest.find()
            .populate('user', 'name email phone')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update bespoke request status (admin)
// @route   PUT /api/bespoke/:id/status
// @access  Private/Admin
const updateBespokeStatus = async (req, res) => {
    try {
        const { status, estimatedDays, budget } = req.body;
        const bespoke = await BespokeRequest.findById(req.params.id);

        if (!bespoke) {
            return res.status(404).json({ message: 'Request not found' });
        }

        if (status) bespoke.status = status;
        if (estimatedDays) bespoke.estimatedDays = estimatedDays;
        if (budget !== undefined) bespoke.budget = Number(budget);

        await bespoke.save();
        res.json({ message: 'Status updated', bespoke });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update bespoke request after advance payment
// @route   PUT /api/bespoke/:id/pay
// @access  Private
const payBespokeAdvance = async (req, res) => {
    try {
        const { paymentId, amountPaid } = req.body;
        const bespoke = await BespokeRequest.findOne({ _id: req.params.id, user: req.user._id });

        if (!bespoke) {
            return res.status(404).json({ message: 'Request not found' });
        }

        bespoke.status = 'in-progress';
        
        await bespoke.save();
        res.json({ message: 'Payment confirmed. Crafting process initiated.', bespoke });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    createBespokeRequest,
    getMyBespokeRequests,
    getAllBespokeRequests,
    updateBespokeStatus,
    payBespokeAdvance
};
