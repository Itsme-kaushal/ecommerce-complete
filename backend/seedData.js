const mongoose = require('mongoose');
require('dotenv').config(); // Load environment variables

// Import models
const userModel = require('./models/userModel');
const productModel = require('./models/productModel');
const addToCartModel = require('./models/cartProduct');

// Sample Users Data
const sampleUsers = [
    {
        name: "John Doe",
        email: "john.doe@example.com",
        password: "$2b$10$hashedPasswordExample1", // In real scenario, hash this
        profilePic: "https://example.com/profiles/john.jpg",
        role: "GENERAL"
    },
    {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        password: "$2b$10$hashedPasswordExample2",
        profilePic: "https://example.com/profiles/jane.jpg",
        role: "GENERAL"
    },
    {
        name: "Admin User",
        email: "admin@example.com",
        password: "$2b$10$hashedPasswordExample3",
        profilePic: "https://example.com/profiles/admin.jpg",
        role: "ADMIN"
    },
    {
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        password: "$2b$10$hashedPasswordExample4",
        profilePic: "https://example.com/profiles/mike.jpg",
        role: "GENERAL"
    },
    {
        name: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        password: "$2b$10$hashedPasswordExample5",
        profilePic: "https://example.com/profiles/sarah.jpg",
        role: "GENERAL"
    }
];

// Sample Products Data
const sampleProducts = [
    {
        productName: "iPhone 14 Pro",
        brandName: "Apple",
        category: "mobiles",
        productImage: [
            "https://example.com/images/iphone14pro_1.jpg",
            "https://example.com/images/iphone14pro_2.jpg"
        ],
        description: "Latest iPhone with A16 Bionic chip and Pro camera system",
        price: 120000,
        sellingPrice: 115000
    },
    {
        productName: "Samsung Galaxy S23",
        brandName: "Samsung",
        category: "mobiles",
        productImage: [
            "https://example.com/images/galaxy_s23_1.jpg",
            "https://example.com/images/galaxy_s23_2.jpg"
        ],
        description: "Premium Samsung smartphone with advanced camera features",
        price: 80000,
        sellingPrice: 75000
    },
    {
        productName: "MacBook Pro M2",
        brandName: "Apple",
        category: "laptops",
        productImage: [
            "https://example.com/images/macbook_pro_m2_1.jpg",
            "https://example.com/images/macbook_pro_m2_2.jpg"
        ],
        description: "Powerful laptop with M2 chip for professionals",
        price: 200000,
        sellingPrice: 195000
    },
    {
        productName: "Dell XPS 13",
        brandName: "Dell",
        category: "laptops",
        productImage: [
            "https://example.com/images/dell_xps13_1.jpg",
            "https://example.com/images/dell_xps13_2.jpg"
        ],
        description: "Ultrabook with InfinityEdge display and premium build",
        price: 90000,
        sellingPrice: 85000
    },
    {
        productName: "Sony WH-1000XM4",
        brandName: "Sony",
        category: "earphones",
        productImage: [
            "https://example.com/images/sony_wh1000xm4_1.jpg",
            "https://example.com/images/sony_wh1000xm4_2.jpg"
        ],
        description: "Premium noise-canceling headphones",
        price: 30000,
        sellingPrice: 25000
    },
    {
        productName: "AirPods Pro",
        brandName: "Apple",
        category: "earphones",
        productImage: [
            "https://example.com/images/airpods_pro_1.jpg",
            "https://example.com/images/airpods_pro_2.jpg"
        ],
        description: "Wireless earbuds with active noise cancellation",
        price: 25000,
        sellingPrice: 22000
    },
    {
        productName: "iPad Air",
        brandName: "Apple",
        category: "tablets",
        productImage: [
            "https://example.com/images/ipad_air_1.jpg",
            "https://example.com/images/ipad_air_2.jpg"
        ],
        description: "Versatile tablet for work and creativity",
        price: 60000,
        sellingPrice: 55000
    },
    {
        productName: "Samsung Smart TV 55\"",
        brandName: "Samsung",
        category: "televisions",
        productImage: [
            "https://example.com/images/samsung_tv_55_1.jpg",
            "https://example.com/images/samsung_tv_55_2.jpg"
        ],
        description: "4K UHD Smart TV with HDR support",
        price: 70000,
        sellingPrice: 65000
    }
];

// Function to connect to MongoDB
async function connectToMongoDB() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI + '/ecommerce', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully!');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
}

// Function to seed data
async function seedData() {
    try {
        console.log('Starting data seeding...');

        // Connect to MongoDB first
        await connectToMongoDB();

        // Check connection status
        if (mongoose.connection.readyState !== 1) {
            throw new Error('MongoDB connection not ready');
        }

        // Clear existing data (optional - remove if you want to keep existing data)
        console.log('Clearing existing data...');
        await userModel.deleteMany({});
        await productModel.deleteMany({});
        await addToCartModel.deleteMany({});

        // Insert users
        console.log('Inserting users...');
        const insertedUsers = await userModel.insertMany(sampleUsers);
        console.log(`${insertedUsers.length} users inserted successfully`);

        // Insert products
        console.log('Inserting products...');
        const insertedProducts = await productModel.insertMany(sampleProducts);
        console.log(`${insertedProducts.length} products inserted successfully`);

        // Create sample cart items
        const sampleCartItems = [
            {
                productId: insertedProducts[0]._id, // iPhone 14 Pro
                quantity: 1,
                userId: insertedUsers[0]._id // John Doe
            },
            {
                productId: insertedProducts[1]._id, // Samsung Galaxy S23
                quantity: 2,
                userId: insertedUsers[0]._id // John Doe
            },
            {
                productId: insertedProducts[2]._id, // MacBook Pro M2
                quantity: 1,
                userId: insertedUsers[1]._id // Jane Smith
            },
            {
                productId: insertedProducts[4]._id, // Sony WH-1000XM4
                quantity: 1,
                userId: insertedUsers[1]._id // Jane Smith
            },
            {
                productId: insertedProducts[5]._id, // AirPods Pro
                quantity: 3,
                userId: insertedUsers[3]._id // Mike Johnson
            },
            {
                productId: insertedProducts[6]._id, // iPad Air
                quantity: 1,
                userId: insertedUsers[4]._id // Sarah Wilson
            },
            {
                productId: insertedProducts[7]._id, // Samsung Smart TV
                quantity: 1,
                userId: insertedUsers[4]._id // Sarah Wilson
            }
        ];

        // Insert cart items
        console.log('Inserting cart items...');
        const insertedCartItems = await addToCartModel.insertMany(sampleCartItems);
        console.log(`${insertedCartItems.length} cart items inserted successfully`);

        console.log('Data seeding completed successfully!');
        
        // Display summary
        console.log('\n=== DATA SUMMARY ===');
        console.log(`Users created: ${insertedUsers.length}`);
        console.log(`Products created: ${insertedProducts.length}`);
        console.log(`Cart items created: ${insertedCartItems.length}`);

        return {
            users: insertedUsers,
            products: insertedProducts,
            cartItems: insertedCartItems
        };

    } catch (error) {
        console.error('Error seeding data:', error);
        throw error;
    } finally {
        // Close the connection
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
            console.log('MongoDB connection closed');
        }
    }
}

// Raw MongoDB queries (for reference or direct MongoDB shell usage)
const rawQueries = {
    // Insert users query
    insertUsers: `
    db.users.insertMany([
        {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "password": "$2b$10$hashedPasswordExample1",
            "profilePic": "https://example.com/profiles/john.jpg",
            "role": "GENERAL",
            "createdAt": new Date(),
            "updatedAt": new Date()
        },
        {
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "password": "$2b$10$hashedPasswordExample2",
            "profilePic": "https://example.com/profiles/jane.jpg",
            "role": "GENERAL",
            "createdAt": new Date(),
            "updatedAt": new Date()
        },
        {
            "name": "Admin User",
            "email": "admin@example.com",
            "password": "$2b$10$hashedPasswordExample3",
            "profilePic": "https://example.com/profiles/admin.jpg",
            "role": "ADMIN",
            "createdAt": new Date(),
            "updatedAt": new Date()
        }
    ]);
    `,

    // Insert products query
    insertProducts: `
    db.products.insertMany([
        {
            "productName": "iPhone 14 Pro",
            "brandName": "Apple",
            "category": "mobiles",
            "productImage": [
                "https://example.com/images/iphone14pro_1.jpg",
                "https://example.com/images/iphone14pro_2.jpg"
            ],
            "description": "Latest iPhone with A16 Bionic chip and Pro camera system",
            "price": 120000,
            "sellingPrice": 115000,
            "createdAt": new Date(),
            "updatedAt": new Date()
        },
        {
            "productName": "MacBook Pro M2",
            "brandName": "Apple",
            "category": "laptops",
            "productImage": [
                "https://example.com/images/macbook_pro_m2_1.jpg",
                "https://example.com/images/macbook_pro_m2_2.jpg"
            ],
            "description": "Powerful laptop with M2 chip for professionals",
            "price": 200000,
            "sellingPrice": 195000,
            "createdAt": new Date(),
            "updatedAt": new Date()
        }
    ]);
    `,

    // Find queries
    findAllUsers: `db.users.find({})`,
    findAllProducts: `db.products.find({})`,
    findAllCartItems: `db.addtocarts.find({})`,
    findUserProducts: `
    db.addtocarts.aggregate([
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "user"
            }
        },
        {
            $lookup: {
                from: "products",
                localField: "productId",
                foreignField: "_id",
                as: "product"
            }
        },
        {
            $unwind: "$user"
        },
        {
            $unwind: "$product"
        }
    ])
    `
};

// Export everything
module.exports = {
    seedData,
    sampleUsers,
    sampleProducts,
    rawQueries
};

// If running this file directly
if (require.main === module) {
    seedData()
        .then(() => {
            console.log('Seeding completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Seeding failed:', error);
            process.exit(1);
        });
}