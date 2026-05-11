const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    getAllItems,
    searchItems,
    addItem,
    toggleFavorite,
    deleteItem,
    getItemsByType,
    getFavoriteItems,
    getItemById,
    updateItem,
    generatePassword
} = require('../controllers/itemController');


router.post('/generate-password', protect, generatePassword);


router.get('/', protect, getAllItems);


router.get('/search', protect, searchItems);


router.get('/favorites', protect, getFavoriteItems);


router.get('/type/:type', protect, getItemsByType);


router.post('/', protect, addItem);


router.patch('/:id/favorite', protect, toggleFavorite);


router.delete('/:id', protect, deleteItem);


router.get('/:id', protect, getItemById);


router.put('/:id', protect, updateItem);

module.exports = router;
