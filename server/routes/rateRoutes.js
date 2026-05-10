const express = require('express');
const router = express.Router();

let lastRates = {
    gold22k: 6250,
    gold24k: 6820,
    silver: 75,
    timestamp: Date.now()
};

let previousRates = { ...lastRates };

const updateRates = () => {
    previousRates = { ...lastRates };
    // Simulate rate change ±0.5%
    lastRates.gold22k = Math.round(lastRates.gold22k * (1 + (Math.random() - 0.5) * 0.01));
    lastRates.gold24k = Math.round(lastRates.gold24k * (1 + (Math.random() - 0.5) * 0.01));
    lastRates.silver = Math.round(lastRates.silver * (1 + (Math.random() - 0.5) * 0.01));
    lastRates.timestamp = Date.now();
};

// Update every 5 minutes
setInterval(updateRates, 5 * 60 * 1000);

// @desc    Get live rates
// @route   GET /api/rates/live
// @access  Public
router.get('/live', (req, res) => {
    const getTrend = (current, prev) => {
        if (current > prev) return 'up';
        if (current < prev) return 'down';
        return 'stable';
    };

    res.json({
        gold22k: { price: lastRates.gold22k, trend: getTrend(lastRates.gold22k, previousRates.gold22k) },
        gold24k: { price: lastRates.gold24k, trend: getTrend(lastRates.gold24k, previousRates.gold24k) },
        silver: { price: lastRates.silver, trend: getTrend(lastRates.silver, previousRates.silver) },
        timestamp: lastRates.timestamp
    });
});

module.exports = router;
