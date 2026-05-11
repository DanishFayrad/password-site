/*
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { 
    getFaceId, 
    enrollFaceId, 
    deleteFaceId 
} = require('../controllers/faceIdController');


router.get('/', protect, getFaceId);


router.post('/', protect, enrollFaceId);


router.delete('/:id', protect, deleteFaceId);

module.exports = router;
*/