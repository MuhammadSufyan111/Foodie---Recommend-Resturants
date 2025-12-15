const Restaurant = require('../models/restaurant.js');
const MenuItem = require('../models/menuItem.js');
const Review = require('../models/review.js');
const Favorite = require('../models/favourite.js');

// Public: list approved restaurants with optional filters
exports.getRestaurants = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = { isApproved: true };

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    if (category) {
      filter.categories = { $in: [category] };
    }

    const restaurants = await Restaurant.find(filter).sort('-createdAt');
    res.json({ restaurants });
  } catch (err) {
    next(err);
  }
};

// Public: get single restaurant with menu & reviews
exports.getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate('owner', 'name');
    if (!restaurant || !restaurant.isApproved) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const menuItems = await MenuItem.find({ restaurant: restaurant._id });
    const reviews = await Review.find({ restaurant: restaurant._id }).populate('user', 'name');
    res.json({ restaurant, menuItems, reviews });
  } catch (err) {
    next(err);
  }
};

// Owner: create restaurant (pending approval) - WITH IMAGE UPLOAD
exports.createRestaurant = async (req, res, next) => {
  try {
    const { name, description, location, categories } = req.body;

    // Parse categories if it's a JSON string (from FormData)
    let parsedCategories = categories;
    if (typeof categories === 'string') {
      try {
        parsedCategories = JSON.parse(categories);
      } catch (e) {
        parsedCategories = [];
      }
    }

    const restaurantData = {
      owner: req.user._id,
      name,
      description,
      location,
      categories: parsedCategories,
      isApproved: false
    };

    if (req.file) {
      restaurantData.images = [`uploads/${req.file.filename}`];
      console.log('Image saved to:', restaurantData.images[0]); // DEBUG
    } else {
      restaurantData.images = [];
    }

    const restaurant = await Restaurant.create(restaurantData);
    res.status(201).json({ restaurant });
  } catch (err) {
    next(err);
  }
};

// Owner: update own restaurant
exports.updateRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found or not yours' });
    }

    Object.assign(restaurant, req.body);
    restaurant.isApproved = false; // re-approve after major changes if desired
    await restaurant.save();
    res.json({ restaurant });
  } catch (err) {
    next(err);
  }
};

// Owner: delete restaurant
exports.deleteRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found or not yours' });
    }

    // Delete related data
    await MenuItem.deleteMany({ restaurant: restaurant._id });
    await Review.deleteMany({ restaurant: restaurant._id });
    await Favorite.deleteMany({ restaurant: restaurant._id });

    await Restaurant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Restaurant and related data deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// Owner: list my restaurants
exports.getMyRestaurants = async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find({ owner: req.user._id });
    res.json({ restaurants });
  } catch (err) {
    next(err);
  }
};
