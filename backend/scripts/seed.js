const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

connectDB();

const products = [
    {
        name: 'Wireless Noise-Canceling Headphones',
        description: 'Experience pure sound with our premium noise-canceling headphones.',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
        currency: 'usd',
    },
    {
        name: 'Smart Watch Series 7',
        description: 'Stay connected and healthy with the latest smart watch technology.',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
        currency: 'usd',
    },
    {
        name: 'Premium Leather Backpack',
        description: 'Handcrafted leather backpack for style and durability.',
        price: 159.50,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
        currency: 'usd',
    },
    {
        name: '4K Ultra HD Monitor',
        description: 'Boost your productivity with crystal clear 4K resolution.',
        price: 499.00,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3306?q=80&w=1000&auto=format&fit=crop',
        currency: 'usd',
    },
    {
        name: 'Mechanical Gaming Keyboard',
        description: 'Tactile feedback and RGB lighting for the ultimate gaming experience.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop',
        currency: 'usd',
    }
];

const importData = async () => {
    try {
        await Product.deleteMany();

        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
