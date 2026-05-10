const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, getCustomers, googleAuth } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleAuth);
router.get('/me', protect, getUserProfile);
router.get('/customers', protect, admin, getCustomers);

module.exports = router;
