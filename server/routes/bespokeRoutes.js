const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
    createBespokeRequest,
    getMyBespokeRequests,
    getAllBespokeRequests,
    updateBespokeStatus
} = require('../controllers/bespokeController');

router.post('/', protect, createBespokeRequest);
router.get('/my', protect, getMyBespokeRequests);
router.get('/all', protect, admin, getAllBespokeRequests);
router.put('/:id/status', protect, admin, updateBespokeStatus);

module.exports = router;
