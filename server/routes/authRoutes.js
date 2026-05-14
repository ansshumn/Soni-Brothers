const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, getCustomers, googleAuth, updateUserProfile } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleAuth);
router.get('/me', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/customers', protect, admin, getCustomers);


module.exports = router;
