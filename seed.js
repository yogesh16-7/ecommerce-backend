const mongoose = require('mongoose');
const { Product } = require('./models/product');
const { Category } = require('./models/category');
require('dotenv/config');

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.CONNECTION_STRING, {
            dbName: 'eshop-database'
        });

        console.log('Connected to database...');

        // Create categories first
        const categories = [
            { name: 'Electronics' },
            { name: 'Clothing' },
            { name: 'Books' }
        ];

        const createdCategories = [];
        for (const cat of categories) {
            const category = new Category(cat);
            await category.save();
            createdCategories.push(category);
            console.log(`Created category: ${cat.name}`);
        }

        // Create products
        const products = [
            {
                name: 'iPhone 15',
                description: 'Latest iPhone with advanced features',
                richDescription: 'The iPhone 15 features a stunning Super Retina XDR display, A17 Bionic chip, and advanced camera system.',
                image: 'http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113233456',
                images: ['http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113233456'],
                brand: 'Apple',
                price: 999,
                category: createdCategories[0].name,
                countInStock: 10,
                rating: 4.5,
                numReviews: 25,
                isFeatured: true
            },
            {
                name: 'MacBook Pro',
                description: 'Powerful laptop for professionals',
                richDescription: 'The MacBook Pro delivers exceptional performance with M3 chip, stunning Liquid Retina XDR display.',
                image: 'http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113412738',
                images: ['http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113412738'],
                brand: 'Apple',
                price: 1999,
                category: createdCategories[0].name,
                countInStock: 5,
                rating: 4.8,
                numReviews: 42,
                isFeatured: true
            },
            {
                name: 'Cotton T-Shirt',
                description: 'Comfortable cotton t-shirt',
                richDescription: 'Made from 100% organic cotton, this t-shirt offers comfort and style.',
                image: 'http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113233456',
                images: ['http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113233456'],
                brand: 'Generic',
                price: 29,
                category: createdCategories[1].name,
                countInStock: 50,
                rating: 4.2,
                numReviews: 18,
                isFeatured: false
            },
            {
                name: 'JavaScript Guide',
                description: 'Comprehensive guide to JavaScript',
                richDescription: 'Learn JavaScript from basics to advanced concepts with practical examples.',
                image: 'http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113412738',
                images: ['http://localhost:3000/public/uploads/WWW.YIFY-TORRENTS.COM.jpg-1768113412738'],
                brand: 'Tech Books',
                price: 49,
                category: createdCategories[2].name,
                countInStock: 20,
                rating: 4.6,
                numReviews: 31,
                isFeatured: false
            }
        ];

        for (const prod of products) {
            const product = new Product(prod);
            await product.save();
            console.log(`Created product: ${prod.name}`);
        }

        console.log('Database seeded successfully!');
        process.exit(0);

    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();