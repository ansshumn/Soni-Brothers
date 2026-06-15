const SiteSetting = require('../models/SiteSetting');
const path = require('path');
const fs = require('fs');

// @desc    Get setting by key
// @route   GET /api/settings/:key
// @access  Public
const getSetting = async (req, res) => {
    try {
        const setting = await SiteSetting.findOne({ key: req.params.key });
        if (setting) {
            res.json({ key: setting.key, value: setting.value });
        } else {
            res.status(404).json({ message: 'Setting not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update setting
// @route   PUT /api/settings/:key
// @access  Admin
const updateSetting = async (req, res) => {
    try {
        const { value } = req.body;
        const setting = await SiteSetting.findOneAndUpdate(
            { key: req.params.key },
            { value },
            { new: true, upsert: true }
        );
        res.json(setting);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Upload video for Craftsmanship
// @route   POST /api/settings/upload-video
// @access  Admin
const uploadVideo = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No video file provided' });
        }

        // Return the public URL for the video
        // Using localhost:5000 directly for this local setup, but in production use relative or base URL
        const videoUrl = `http://localhost:5000/uploads/videos/${req.file.filename}`;

        // Save it to settings
        const setting = await SiteSetting.findOneAndUpdate(
            { key: 'craftsmanshipVideo' },
            { value: videoUrl },
            { new: true, upsert: true }
        );

        res.json({ url: videoUrl, setting });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error during upload' });
    }
};

// @desc    Delete video for Craftsmanship
// @route   DELETE /api/settings/upload-video
// @access  Admin
const deleteVideo = async (req, res) => {
    try {
        await SiteSetting.findOneAndDelete({ key: 'craftsmanshipVideo' });
        res.json({ message: 'Video removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error during delete' });
    }
}


module.exports = { getSetting, updateSetting, uploadVideo, deleteVideo };
