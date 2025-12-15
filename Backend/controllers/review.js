const Review = require('../models/review.js');
const Restaurant = require('../models/restaurant.js');

exports.createReview = async (req, res, next) => {
  try {
    const { restaurantId, rating, comment } = req.body;
    const restaurant = await Restaurant.findOne({ _id: restaurantId, isApproved: true });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const review = await Review.create({
      user: req.user._id,
      restaurant: restaurantId,
      rating,
      comment
    });

    // Recalculate average rating
    const stats = await Review.aggregate([
      { $match: { restaurant: restaurant._id } },
      { $group: { _id: '$restaurant', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    if (stats.length > 0) {
      restaurant.averageRating = stats[0].avgRating;
      restaurant.reviewCount = stats[0].count;
      await restaurant.save();
    }

    res.status(201).json({ review });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'You already reviewed this restaurant' });
    }
    next(err);
  }
};
