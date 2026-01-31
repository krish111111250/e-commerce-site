const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to DB
const connect = async () => {
    try {
        // We need to match the connection logic in config/db.js
        // I'll just assume MONGO_URI is in env or use localhost default
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/easyhome', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

const sampleProducts = [
    {
        name: 'iPhone 13 Pro',
        description: 'Latest iPhone with A15 Bionic chip',
        price: 99999,
        category: 'new',
        image: 'https://m.media-amazon.com/images/I/61sDyXAepuL._SL1500_.jpg',
        brand: 'Apple',
        rating: 4.8,
        numReviews: 12,
        countInStock: 10
    },
    {
        name: 'Samsung Galaxy S21',
        description: 'Flagship Android phone with 120Hz display',
        price: 79999,
        category: 'new',
        image: 'https://m.media-amazon.com/images/I/81Bs8jCZ7BL._SL1500_.jpg',
        brand: 'Samsung',
        rating: 4.5,
        numReviews: 8,
        countInStock: 7
    },
    {
        name: 'MacBook Pro 2021',
        description: 'Powerful laptop with M1 Pro chip',
        price: 199999,
        category: 'new',
        image: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp-spacegray-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664497359481',
        brand: 'Apple',
        rating: 4.9,
        numReviews: 15,
        countInStock: 5
    },
    {
        name: 'Refurbished iPad Air',
        description: 'Certified refurbished iPad Air with warranty',
        price: 39999,
        category: 'refurbished',
        image: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-pro-12-select-cell-spacegray-202104_FMT_WHH?wid=1000&hei=1000&fmt=jpeg&qlt=90&.v=1617126628000',
        brand: 'Apple',
        rating: 4.3,
        numReviews: 6,
        countInStock: 8
    },
    {
        name: 'Refurbished Dell XPS 13',
        description: 'Factory refurbished Dell XPS 13 laptop',
        price: 89999,
        category: 'refurbished',
        image: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9315/media-gallery/looks-t2/xps-13-9315-t2-blue-gallery-3.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=606&qlt=100,1&resMode=sharp2&size=606,402&chrss=full',
        brand: 'Dell',
        rating: 4.2,
        numReviews: 9,
        countInStock: 4
    },
    {
        name: 'Sony PlayStation 5',
        description: 'Next-gen gaming console for rent',
        price: 499,
        category: 'rental',
        image: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-product-thumbnail-01-en-14sep21?$facebook$',
        brand: 'Sony',
        rating: 4.7,
        numReviews: 18,
        countInStock: 3
    },
    {
        name: 'DJI Drone',
        description: 'Professional drone for photography and videography',
        price: 799,
        category: 'rental',
        image: 'https://m.media-amazon.com/images/I/51fISsZgWXL._AC_SL1000_.jpg',
        brand: 'DJI',
        rating: 4.6,
        numReviews: 7,
        countInStock: 2
    }
];

const seedData = async () => {
    await connect();

    try {
        await Product.deleteMany();
        console.log('Data Destroyed...');

        await Product.insertMany(sampleProducts);
        console.log('Data Imported...');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
