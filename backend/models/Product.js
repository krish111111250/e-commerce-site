const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name'],
    trim: true,
    maxlength: 100,
  },
  price: {
    type: Number,
    required: [true, 'Please provide product price'],
    default: 0,
  },
  description: {
    type: String,
    required: [true, 'Please provide product description'],
    maxlength: 1000,
  },
  image: {
    type: String,
    default: '/uploads/example.jpeg',
  },
  category: {
    type: String,
    required: [true, 'Please provide product category'],
    enum: ['new', 'refurbished', 'rental'],
  },
  brand: {
    type: String,
    required: [true, 'Please provide product brand'],
    enum: {
      values: ['Apple', 'Samsung', 'Dell', 'Sony', 'DJI', 'Other'],
      message: '{VALUE} is not supported',
    },
  },
  countInStock: {
    type: Number,
    required: true,
    default: 15,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  user: {
    type: mongoose.Types.ObjectId,
    ref: 'User',
    required: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
