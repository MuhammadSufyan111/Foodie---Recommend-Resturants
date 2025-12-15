const Restaurant = require('../models/restaurant.js');

exports.getPendingRestaurants = async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find({ isApproved: false }).populate('owner', 'name email');
    res.json({ restaurants });
  } catch (err) {
    next(err);
  }
};

exports.approveRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    restaurant.isApproved = true;
    await restaurant.save();
    res.json({ restaurant });
  } catch (err) {
    next(err);
  }
};

exports.rejectRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.json({ message: 'Restaurant rejected and removed' });
  } catch (err) {
    next(err);
  }
};
