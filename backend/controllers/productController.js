const Product = require('../models/Product');

// Get all products
const getProducts = async (req, res) => {
  try {
    const category = req.query.category;
    const query = category ? { category } : {};

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get sample products for demo
const getSampleProducts = async (req, res) => {
  try {
    // Sample products data
    const sampleProducts = [
      {
        name: 'iPhone 13 Pro',
        description: 'Latest iPhone with A15 Bionic chip',
        price: 999,
        category: 'new',
        image: '/images/iphone13.jpg',
        brand: 'Apple',
        rating: 4.8,
        numReviews: 12,
        countInStock: 10
      },
      {
        name: 'Samsung Galaxy S21',
        description: 'Flagship Android phone with 120Hz display',
        price: 799,
        category: 'new',
        image: '/images/samsungs21.jpg',
        brand: 'Samsung',
        rating: 4.5,
        numReviews: 8,
        countInStock: 7
      },
      {
        name: 'MacBook Pro 2021',
        description: 'Powerful laptop with M1 Pro chip',
        price: 1999,
        category: 'new',
        image: '/images/macbookpro.jpg',
        brand: 'Apple',
        rating: 4.9,
        numReviews: 15,
        countInStock: 5
      },
      {
        name: 'Refurbished iPad Air',
        description: 'Certified refurbished iPad Air with warranty',
        price: 399,
        category: 'refurbished',
        image: '/images/ipadair.jpg',
        brand: 'Apple',
        rating: 4.3,
        numReviews: 6,
        countInStock: 8
      },
      {
        name: 'Refurbished Dell XPS 13',
        description: 'Factory refurbished Dell XPS 13 laptop',
        price: 899,
        category: 'refurbished',
        image: '/images/dellxps.jpg',
        brand: 'Dell',
        rating: 4.2,
        numReviews: 9,
        countInStock: 4
      },
      {
        name: 'Sony PlayStation 5',
        description: 'Next-gen gaming console for rent',
        price: 49,
        category: 'rental',
        image: '/images/ps5.jpg',
        brand: 'Sony',
        rating: 4.7,
        numReviews: 18,
        countInStock: 3
      },
      {
        name: 'DJI Drone',
        description: 'Professional drone for photography and videography',
        price: 79,
        category: 'rental',
        image: '/images/djidrone.jpg',
        brand: 'DJI',
        rating: 4.6,
        numReviews: 7,
        countInStock: 2
      }
    ];

    res.json(sampleProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getSampleProducts
};