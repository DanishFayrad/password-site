const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { 
    getSettings, 
    // updateFingerprint, 
    // updateFaceId 
} = require('../controllers/settingController');


router.get('/', protect, getSettings);


// router.patch('/fingerprint', protect, updateFingerprint);

// router.patch('/faceid', protect, updateFaceId);

module.exports = router;