const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favourite.js');
const { auth } = require('../middleware/auth.js');

// POST /api/favorites/:restaurantId
router.post('/:restaurantId', auth, favoriteController.addFavorite);

// DELETE /api/favorites/:restaurantId
router.delete('/:restaurantId', auth, favoriteController.removeFavorite);

// GET /api/favorites
router.get('/', auth, favoriteController.getMyFavorites);

module.exports = router;
