const Favorite = require('../models/favourite.js');
const Restaurant = require('../models/restaurant.js');

exports.addFavorite = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const restaurant = await Restaurant.findOne({ _id: restaurantId, isApproved: true });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const favorite = await Favorite.create({
      user: req.user._id,
      restaurant: restaurantId
    });

    res.status(201).json({ favorite });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Already in favorites' });
    }
    next(err);
  }
};

exports.removeFavorite = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    await Favorite.findOneAndDelete({
      user: req.user._id,
      restaurant: restaurantId
    });
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    next(err);
  }
};

exports.getMyFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('restaurant');
    res.json({ favorites });
  } catch (err) {
    next(err);
  }
};
