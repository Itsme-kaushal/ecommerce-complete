const mongoose = require('mongoose');
require('dotenv').config();

// Define schemas and models directly in this file for standalone execution
const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: String,
    profilePic: String,
    role: String,
}, {
    timestamps: true
});

const productSchema = new mongoose.Schema({
    productName: String,
    brandName: String,
    category: String,
    productImage: [],
    description: String,
    price: Number,
    sellingPrice: Number
}, {
    timestamps: true
});

const addToCartSchema = new mongoose.Schema({
    productId: {
        ref: 'product',
        type: String,
    },
    quantity: Number,
    userId: String,
}, {
    timestamps: true
});

// Models
const User = mongoose.model("user", userSchema);
const Product = mongoose.model("product", productSchema);
const AddToCart = mongoose.model("addToCart", addToCartSchema);

// Sample Data
const sampleUsers = [
    {
        name: "John Doe",
        email: "john.doe@example.com",
        password: "$2b$10$hashedPasswordExample1",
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

const sampleProducts = [
    {
        productName: "iPhone 14 Pro",
        brandName: "Apple",
        category: "mobiles",
        productImage: [
            "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/3/5/l/iphone-14-pro-mq0g3hn-a-apple-original-imaghx9qygjjg8hz.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/b/u/f/iphone-14-pro-mq0t3hn-a-apple-original-imaghx9qyn634v4h.jpeg"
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
            "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/5/x/r/galaxy-s23-5g-sm-s911bztdins-samsung-original-imagpxdrfsgthxvz.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/j/9/j/galaxy-s23-5g-sm-s911bztdins-samsung-original-imagpxdrvy2zbtgg.jpeg"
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
            "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/2/v/v/macbook-pro-thin-and-light-laptop-apple-original-imagfdf4hydqbgnh.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/b/y/s/macbook-pro-thin-and-light-laptop-apple-original-imagfdf4qvsff8dj.jpeg"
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
            "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/r/e/7/xps-13-thin-and-light-laptop-dell-original-imagtbgbgu97fhxh.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/4/u/k/xps-13-thin-and-light-laptop-dell-original-imagtbgb6tza5uyp.jpeg"
        ],
        description: "Ultrabook with InfinityEdge display and premium build",
        price: 90000,
        sellingPrice: 85000
    },
    {
        productName: "Sony WH-1000XM5",
        brandName: "Sony",
        category: "earphones",
        productImage: [
            "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/k/h/f/wh-1000xm5-sony-original-imagpqg2gunvzsxy.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/f/6/2/wh-1000xm5-sony-original-imagpqg2h9anjgje.jpeg"
        ],
        description: "Industry-leading noise canceling headphones",
        price: 35000,
        sellingPrice: 30000
    },
    {
        productName: "AirPods Pro (2nd Gen)",
        brandName: "Apple",
        category: "earphones",
        productImage: [
            "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/k/y/o/mql33hn-a-apple-original-imaghxgrfugkuyfw.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/s/b/o/mql33hn-a-apple-original-imaghxgr4zkym9cy.jpeg"
        ],
        description: "Wireless earbuds with active noise cancellation",
        price: 25000,
        sellingPrice: 22000
    },
    {
        productName: "iPad Air 5th Gen",
        brandName: "Apple",
        category: "tablets",
        productImage: [
            "https://rukminim2.flixcart.com/image/312/312/xif0q/tablet/a/r/o/mm9f3hn-a-apple-original-imagg5dgpuznqkdb.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/tablet/k/8/r/mm9f3hn-a-apple-original-imagg5dg4ysgz8gs.jpeg"
        ],
        description: "Versatile tablet for work and creativity with M1 chip",
        price: 60000,
        sellingPrice: 55000
    },
    {
        productName: "Samsung 55\" Neo QLED 4K TV",
        brandName: "Samsung",
        category: "televisions",
        productImage: [
            "https://rukminim2.flixcart.com/image/312/312/xif0q/television/5/x/s/qa55qn90cakxxl-samsung-original-imagh4zrhzczpxyy.jpeg",
            "https://rukminim2.flixcart.com/image/312/312/xif0q/television/i/n/d/qa55qn90cakxxl-samsung-original-imagh4zryd6ma4ce.jpeg"
        ],
        description: "Premium 4K Neo QLED Smart TV with Quantum HDR",
        price: 180000,
        sellingPrice: 170000
    }
];

async function seedDatabase() {
    try {
        console.log('🚀 Starting database seeding process...');
        
        // Connect to MongoDB with better options
        const mongoUri = process.env.MONGODB_URI + '/ecommerce';
        console.log('🔗 Connecting to MongoDB...');
        
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000, // 30 seconds
            socketTimeoutMS: 45000, // 45 seconds
        });
        
        console.log('✅ MongoDB connected successfully!');
        console.log('📊 Database:', mongoose.connection.name);
        
        // Clear existing data
        console.log('🗑️  Clearing existing collections...');
        await User.deleteMany({});
        await Product.deleteMany({});
        await AddToCart.deleteMany({});
        console.log('✅ Collections cleared successfully!');
        
        // Insert users
        console.log('👥 Inserting users...');
        const insertedUsers = await User.insertMany(sampleUsers);
        console.log(`✅ ${insertedUsers.length} users inserted successfully!`);
        
        // Insert products
        console.log('📦 Inserting products...');
        const insertedProducts = await Product.insertMany(sampleProducts);
        console.log(`✅ ${insertedProducts.length} products inserted successfully!`);
        
        // Create sample cart items
        const sampleCartItems = [
            {
                productId: insertedProducts[0]._id.toString(),
                quantity: 1,
                userId: insertedUsers[0]._id.toString()
            },
            {
                productId: insertedProducts[1]._id.toString(),
                quantity: 2,
                userId: insertedUsers[0]._id.toString()
            },
            {
                productId: insertedProducts[2]._id.toString(),
                quantity: 1,
                userId: insertedUsers[1]._id.toString()
            },
            {
                productId: insertedProducts[4]._id.toString(),
                quantity: 1,
                userId: insertedUsers[1]._id.toString()
            },
            {
                productId: insertedProducts[5]._id.toString(),
                quantity: 2,
                userId: insertedUsers[3]._id.toString()
            },
            {
                productId: insertedProducts[6]._id.toString(),
                quantity: 1,
                userId: insertedUsers[4]._id.toString()
            },
            {
                productId: insertedProducts[7]._id.toString(),
                quantity: 1,
                userId: insertedUsers[4]._id.toString()
            }
        ];
        
        // Insert cart items
        console.log('🛒 Inserting cart items...');
        const insertedCartItems = await AddToCart.insertMany(sampleCartItems);
        console.log(`✅ ${insertedCartItems.length} cart items inserted successfully!`);
        
        // Display summary
        console.log('\n🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY!');
        console.log('=' .repeat(50));
        console.log(`👥 Users created: ${insertedUsers.length}`);
        console.log(`📦 Products created: ${insertedProducts.length}`);
        console.log(`🛒 Cart items created: ${insertedCartItems.length}`);
        console.log('=' .repeat(50));
        
        // Show sample data
        console.log('\n📋 Sample Users:');
        insertedUsers.forEach((user, index) => {
            console.log(`  ${index + 1}. ${user.name} (${user.email}) - Role: ${user.role}`);
        });
        
        console.log('\n📋 Sample Products:');
        insertedProducts.forEach((product, index) => {
            console.log(`  ${index + 1}. ${product.productName} - ${product.brandName} (₹${product.sellingPrice})`);
        });
        
        return {
            users: insertedUsers,
            products: insertedProducts,
            cartItems: insertedCartItems
        };
        
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        
        if (error.name === 'MongooseServerSelectionError') {
            console.error('💡 Connection tips:');
            console.error('   - Check your internet connection');
            console.error('   - Verify your MongoDB URI and credentials');
            console.error('   - Ensure your IP is whitelisted in MongoDB Atlas');
        }
        
        throw error;
        
    } finally {
        // Close connection
        if (mongoose.connection.readyState === 1) {
            await mongoose.disconnect();
            console.log('🔌 MongoDB connection closed');
        }
    }
}

// Run the seeding function
if (require.main === module) {
    seedDatabase()
        .then(() => {
            console.log('🏁 Seeding process completed successfully!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('💥 Seeding process failed:', error.message);
            process.exit(1);
        });
}

module.exports = { seedDatabase, sampleUsers, sampleProducts };