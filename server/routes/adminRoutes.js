const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Protect all admin routes with auth and admin middlewares
router.use(protect);
router.use(admin);

router.get('/dashboard/stats', adminController.getDashboardStats);

module.exports = router;
