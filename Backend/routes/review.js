const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review.js');
const { auth } = require('../middleware/auth.js');

// POST /api/reviews
router.post('/', auth, reviewController.createReview);

module.exports = router;
