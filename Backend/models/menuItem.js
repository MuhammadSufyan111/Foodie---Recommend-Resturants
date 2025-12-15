const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    },
    description: String,
    imageUrl: String,
    category: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
