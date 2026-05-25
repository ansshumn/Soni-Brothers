const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { sendWelcomeEmail } = require('../utils/sendEmail');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
        goldCoins: 100 // Welcome Bonus
    });



    if (user) {
        // Send welcome email (async, non-blocking)
        sendWelcomeEmail(user);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            goldCoins: user.goldCoins,
            token: generateToken(user._id)
        });

    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            goldCoins: user.goldCoins,
            token: generateToken(user._id)
        });

    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            phone: user.phone,
            addresses: user.addresses,
            goldCoins: user.goldCoins
        });

    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Get all customers (Admin)
// @route   GET /api/auth/customers
// @access  Private/Admin
const getCustomers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 }).lean();
        
        const Order = require('../models/Order');
        
        const orderCounts = await Order.aggregate([
            { $group: { _id: "$user", count: { $sum: 1 } } }
        ]);

        const orderCountMap = {};
        orderCounts.forEach(oc => {
            orderCountMap[oc._id.toString()] = oc.count;
        });

        const usersWithCount = users.map(u => ({
            ...u,
            orderCount: orderCountMap[u._id.toString()] || 0
        }));

        res.json(usersWithCount);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const https = require('https');

// @desc    Auth user with Google token (Firebase ID Token)
// @route   POST /api/auth/google
// @access  Public
const googleAuth = async (req, res) => {
    const { idToken } = req.body;

    if (!idToken) {
        return res.status(400).json({ message: 'No token provided' });
    }

    try {
        // Correct way to verify Firebase ID tokens server-side using Google Identity Toolkit API
        // This avoids "No pem found" and "Wrong Audience" issues
        const FIREBASE_API_KEY = "AIzaSyD6GgUihe6wHsYCp2dK-93r__Boy4pfIKc";
        const postData = JSON.stringify({ idToken: idToken });

        const options = {
            hostname: 'identitytoolkit.googleapis.com',
            port: 443,
            path: `/v1/accounts:lookup?key=${FIREBASE_API_KEY}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': postData.length
            }
        };

        const gReq = https.request(options, (gRes) => {
            let data = '';
            gRes.on('data', (d) => { data += d; });
            gRes.on('end', async () => {
                const info = JSON.parse(data);

                if (info.error) {
                    console.error("Firebase Verification Error:", info.error.message);
                    return res.status(401).json({ message: 'Auth Failed: ' + info.error.message });
                }

                if (!info.users || info.users.length === 0) {
                    return res.status(401).json({ message: 'User not found in token' });
                }

                const googleUser = info.users[0];
                const { localId: googleId, email, displayName: name, photoUrl: picture } = googleUser;

                let user = await User.findOne({ email });

                if (!user) {
                    user = await User.create({
                        name: name || email.split('@')[0],
                        email,
                        googleId,
                        password: Math.random().toString(36).slice(-10) + 'A1!',
                        avatar: picture,
                        role: 'user'
                    });
                }

                const token = generateToken(user._id);

                res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar,
                    goldCoins: user.goldCoins,
                    token
                });

            });
        });

        gReq.on('error', (e) => {
            console.error("Identity Toolkit Request Error:", e);
            res.status(500).json({ message: 'Internal server error during verification' });
        });

        gReq.write(postData);
        gReq.end();

    } catch (error) {
        console.error("Google Auth General Error:", error);
        res.status(500).json({ message: 'Authentication failed' });
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.phone = req.body.phone || user.phone;
        if (req.body.addresses) {
            user.addresses = req.body.addresses;
        }
        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            phone: updatedUser.phone,
            addresses: updatedUser.addresses,
            goldCoins: updatedUser.goldCoins,
            token: generateToken(updatedUser._id),
        });

    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

module.exports = { registerUser, loginUser, getUserProfile, getCustomers, googleAuth, updateUserProfile };

