const express = require('express');
const router = express.Router();
const { getProducts, getSampleProducts } = require('../controllers/productController');

// Get all products
router.get('/', getProducts);

// Get sample products
router.get('/sample', getSampleProducts);

module.exports = router;