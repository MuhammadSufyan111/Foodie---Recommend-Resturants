const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.js');
const { auth, authorize } = require('../middleware/auth.js');

// Admin-only routes
router.get('/restaurants/pending', auth, authorize('admin'), adminController.getPendingRestaurants);
router.patch('/restaurants/:id/approve', auth, authorize('admin'), adminController.approveRestaurant);
router.delete('/restaurants/:id/reject', auth, authorize('admin'), adminController.rejectRestaurant);

module.exports = router;
