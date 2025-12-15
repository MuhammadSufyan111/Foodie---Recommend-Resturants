const MenuItem = require('../models/menuItem.js');
const Restaurant = require('../models/restaurant.js');

exports.createMenuItem = async (req, res, next) => {
  try {
    const { restaurantId, name, price, description, category } = req.body;
    
    // ✅ FIX: Use relative path instead of req.file.path
    let imageUrl = null;
    if (req.file) {
      imageUrl = `uploads/${req.file.filename}`;
      console.log('Menu item image saved to:', imageUrl); // DEBUG
    }

    const restaurant = await Restaurant.findOne({
      _id: restaurantId,
      owner: req.user._id
    });

    if (!restaurant) {
      return res.status(403).json({ message: 'Not your restaurant' });
    }

    const menuItem = await MenuItem.create({
      restaurant: restaurantId,
      name,
      price,
      description,
      imageUrl,
      category
    });

    res.status(201).json({ menuItem });
  } catch (err) {
    next(err);
  }
};

exports.updateMenuItem = async (req, res, next) => {
  try {
    const { name, price, description, category } = req.body;
    
    // Find menu item
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant');
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Check if user owns the restaurant
    if (menuItem.restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this menu item' });
    }

    // Update fields
    if (name) menuItem.name = name;
    if (price) menuItem.price = price;
    if (description) menuItem.description = description;
    if (category) menuItem.category = category;

    // ✅ FIX: Update image with relative path
    if (req.file) {
      menuItem.imageUrl = `uploads/${req.file.filename}`;
    }

    await menuItem.save();
    res.json({ menuItem });
  } catch (err) {
    next(err);
  }
};

exports.deleteMenuItem = async (req, res, next) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant');
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Check if user owns the restaurant
    if (menuItem.restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this menu item' });
    }

    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (err) {
    next(err);
  }
};
