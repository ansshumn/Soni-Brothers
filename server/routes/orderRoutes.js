const express = require('express');
const router = express.Router();
const { getOrders, updateOrderStatus, createOrder, getMyOrders, trackOrder } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder);
router.post('/guest', createOrder);
router.get('/', protect, admin, getOrders);
router.get('/myorders', protect, getMyOrders);
router.get('/:id/track', trackOrder);
router.put('/:id/status', protect, admin, updateOrderStatus);



module.exports = router;
