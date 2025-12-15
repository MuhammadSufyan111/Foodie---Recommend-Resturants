const express = require('express');
const router = express.Router();
const menuItemController = require('../controllers/menuItem.js');
const { auth } = require('../middleware/auth.js');
const upload = require('../utils/multer.js'); // Import from utils folder

// Owner adds a menu item with image
router.post('/', auth, upload.single('image'), menuItemController.createMenuItem);

// Update menu item (with optional new image)
router.put('/:id', auth, upload.single('image'), menuItemController.updateMenuItem);

// Delete menu item
router.delete('/:id', auth, menuItemController.deleteMenuItem);

module.exports = router;
