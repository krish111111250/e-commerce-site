const express = require('express');
const router = express.Router();
const { getProducts, getSampleProducts, getProductById } = require('../controllers/productController');

router.get('/', getProducts);
router.get('/sample', getSampleProducts);
router.get('/:id', getProductById);

module.exports = router;
