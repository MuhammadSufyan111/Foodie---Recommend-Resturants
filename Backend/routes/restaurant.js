const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurant.js');
const { auth } = require('../middleware/auth.js');
const upload = require('../utils/multer.js'); // Import multer

// Public routes
router.get('/', restaurantController.getRestaurants);
router.get('/:id', restaurantController.getRestaurantById);

// Authenticated owner routes
router.post('/', auth, upload.single('image'), restaurantController.createRestaurant); // Added upload.single('image')
router.get('/me/own', auth, restaurantController.getMyRestaurants);
router.put('/:id', auth, restaurantController.updateRestaurant);
router.delete('/:id', auth, restaurantController.deleteRestaurant);

module.exports = router;
