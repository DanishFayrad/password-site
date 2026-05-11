/*
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    getFingerprints,
    addFingerprint,
    renameFingerprint,
    deleteFingerprint
} = require('../controllers/fingerprintController');


router.get('/', protect, getFingerprints);


router.post('/', protect, addFingerprint);


router.patch('/:id', protect, renameFingerprint);


router.delete('/:id', protect, deleteFingerprint);

module.exports = router;
*/