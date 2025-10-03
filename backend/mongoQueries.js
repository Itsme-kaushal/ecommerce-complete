// MongoDB Queries for E-Commerce MERN App
// Run these queries directly in MongoDB shell or MongoDB Compass

// ===== USER QUERIES =====

// 1. Insert sample users
db.users.insertMany([
    {
        "name": "John Doe",
        "email": "john.doe@example.com",
        "password": "$2b$10$hashedPasswordExample1", // Remember to hash passwords in real app
        "profilePic": "https://example.com/profiles/john.jpg",
        "role": "GENERAL"
    },
    {
        "name": "Jane Smith",
        "email": "jane.smith@example.com",
        "password": "$2b$10$hashedPasswordExample2",
        "profilePic": "https://example.com/profiles/jane.jpg",
        "role": "GENERAL"
    },
    {
        "name": "Admin User",
        "email": "admin@example.com",
        "password": "$2b$10$hashedPasswordExample3",
        "profilePic": "https://example.com/profiles/admin.jpg",
        "role": "ADMIN"
    },
    {
        "name": "Mike Johnson",
        "email": "mike.johnson@example.com",
        "password": "$2b$10$hashedPasswordExample4",
        "profilePic": "https://example.com/profiles/mike.jpg",
        "role": "GENERAL"
    },
    {
        "name": "Sarah Wilson",
        "email": "sarah.wilson@example.com",
        "password": "$2b$10$hashedPasswordExample5",
        "profilePic": "https://example.com/profiles/sarah.jpg",
        "role": "GENERAL"
    }
]);

// ===== PRODUCT QUERIES =====

// 2. Insert sample products
db.products.insertMany([
    {
        "productName": "iPhone 14 Pro",
        "brandName": "Apple",
        "category": "mobiles",
        "productImage": [
            "https://example.com/images/iphone14pro_1.jpg",
            "https://example.com/images/iphone14pro_2.jpg",
            "https://example.com/images/iphone14pro_3.jpg"
        ],
        "description": "Latest iPhone with A16 Bionic chip and Pro camera system. Features Dynamic Island, Always-On display, and advanced photography capabilities.",
        "price": 120000,
        "sellingPrice": 115000
    },
    {
        "productName": "Samsung Galaxy S23 Ultra",
        "brandName": "Samsung",
        "category": "mobiles",
        "productImage": [
            "https://example.com/images/galaxy_s23_1.jpg",
            "https://example.com/images/galaxy_s23_2.jpg"
        ],
        "description": "Premium Samsung smartphone with S Pen, 200MP camera, and 5000mAh battery",
        "price": 125000,
        "sellingPrice": 118000
    },
    {
        "productName": "MacBook Pro M2 14-inch",
        "brandName": "Apple",
        "category": "laptops",
        "productImage": [
            "https://example.com/images/macbook_pro_m2_1.jpg",
            "https://example.com/images/macbook_pro_m2_2.jpg"
        ],
        "description": "Powerful laptop with M2 Pro chip, Liquid Retina XDR display, and up to 22 hours battery life",
        "price": 200000,
        "sellingPrice": 195000
    },
    {
        "productName": "Dell XPS 13 Plus",
        "brandName": "Dell",
        "category": "laptops",
        "productImage": [
            "https://example.com/images/dell_xps13_1.jpg",
            "https://example.com/images/dell_xps13_2.jpg"
        ],
        "description": "Premium ultrabook with 12th Gen Intel Core processors and stunning OLED display option",
        "price": 140000,
        "sellingPrice": 135000
    },
    {
        "productName": "Sony WH-1000XM5",
        "brandName": "Sony",
        "category": "earphones",
        "productImage": [
            "https://example.com/images/sony_wh1000xm5_1.jpg",
            "https://example.com/images/sony_wh1000xm5_2.jpg"
        ],
        "description": "Industry-leading noise canceling headphones with 30-hour battery life",
        "price": 35000,
        "sellingPrice": 30000
    },
    {
        "productName": "AirPods Pro (2nd Gen)",
        "brandName": "Apple",
        "category": "earphones",
        "productImage": [
            "https://example.com/images/airpods_pro_1.jpg",
            "https://example.com/images/airpods_pro_2.jpg"
        ],
        "description": "Wireless earbuds with active noise cancellation and spatial audio",
        "price": 25000,
        "sellingPrice": 22000
    },
    {
        "productName": "iPad Pro 12.9-inch M2",
        "brandName": "Apple",
        "category": "tablets",
        "productImage": [
            "https://example.com/images/ipad_pro_1.jpg",
            "https://example.com/images/ipad_pro_2.jpg"
        ],
        "description": "Most advanced iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil hover",
        "price": 110000,
        "sellingPrice": 105000
    },
    {
        "productName": "Samsung Neo QLED 65\" 4K TV",
        "brandName": "Samsung",
        "category": "televisions",
        "productImage": [
            "https://example.com/images/samsung_neo_qled_1.jpg",
            "https://example.com/images/samsung_neo_qled_2.jpg"
        ],
        "description": "Premium 4K Neo QLED Smart TV with Quantum HDR and Object Tracking Sound",
        "price": 180000,
        "sellingPrice": 170000
    },
    {
        "productName": "Canon EOS R5",
        "brandName": "Canon",
        "category": "camera",
        "productImage": [
            "https://example.com/images/canon_r5_1.jpg",
            "https://example.com/images/canon_r5_2.jpg"
        ],
        "description": "Professional mirrorless camera with 45MP sensor and 8K video recording",
        "price": 350000,
        "sellingPrice": 340000
    },
    {
        "productName": "Nintendo Switch OLED",
        "brandName": "Nintendo",
        "category": "gaming",
        "productImage": [
            "https://example.com/images/nintendo_switch_1.jpg",
            "https://example.com/images/nintendo_switch_2.jpg"
        ],
        "description": "Portable gaming console with vibrant OLED screen and enhanced audio",
        "price": 35000,
        "sellingPrice": 33000
    }
]);

// ===== CART QUERIES (Run after getting user and product IDs) =====

// 3. First, get user IDs
var users = db.users.find().toArray();
var products = db.products.find().toArray();

// 4. Insert cart items using the actual IDs
db.addtocarts.insertMany([
    {
        "productId": products[0]._id, // iPhone 14 Pro
        "quantity": 1,
        "userId": users[0]._id // John Doe
    },
    {
        "productId": products[1]._id, // Samsung Galaxy S23
        "quantity": 1,
        "userId": users[0]._id // John Doe
    },
    {
        "productId": products[2]._id, // MacBook Pro M2
        "quantity": 1,
        "userId": users[1]._id // Jane Smith
    },
    {
        "productId": products[4]._id, // Sony WH-1000XM5
        "quantity": 2,
        "userId": users[1]._id // Jane Smith
    },
    {
        "productId": products[5]._id, // AirPods Pro
        "quantity": 1,
        "userId": users[3]._id // Mike Johnson
    },
    {
        "productId": products[6]._id, // iPad Pro
        "quantity": 1,
        "userId": users[3]._id // Mike Johnson
    },
    {
        "productId": products[7]._id, // Samsung TV
        "quantity": 1,
        "userId": users[4]._id // Sarah Wilson
    },
    {
        "productId": products[8]._id, // Canon EOS R5
        "quantity": 1,
        "userId": users[2]._id // Admin User
    }
]);

// ===== USEFUL QUERY EXAMPLES =====

// 5. Find all users
db.users.find({});

// 6. Find all products
db.products.find({});

// 7. Find all cart items
db.addtocarts.find({});

// 8. Find products by category
db.products.find({"category": "mobiles"});

// 9. Find products by brand
db.products.find({"brandName": "Apple"});

// 10. Find products within price range
db.products.find({"sellingPrice": {$gte: 20000, $lte: 50000}});

// 11. Find cart items for a specific user (replace with actual user ID)
db.addtocarts.find({"userId": ObjectId("USER_ID_HERE")});

// 12. Get user's cart with product details (aggregation)
db.addtocarts.aggregate([
    {
        $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "product"
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user"
        }
    },
    {
        $unwind: "$product"
    },
    {
        $unwind: "$user"
    },
    {
        $project: {
            "_id": 1,
            "quantity": 1,
            "createdAt": 1,
            "updatedAt": 1,
            "user.name": 1,
            "user.email": 1,
            "product.productName": 1,
            "product.brandName": 1,
            "product.sellingPrice": 1,
            "product.productImage": 1
        }
    }
]);

// 13. Count products by category
db.products.aggregate([
    {
        $group: {
            _id: "$category",
            count: {$sum: 1},
            avgPrice: {$avg: "$sellingPrice"}
        }
    }
]);

// 14. Find most expensive products
db.products.find().sort({"sellingPrice": -1}).limit(5);

// 15. Find users with items in cart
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
        $unwind: "$user"
    },
    {
        $group: {
            _id: "$userId",
            userName: {$first: "$user.name"},
            userEmail: {$first: "$user.email"},
            totalItems: {$sum: "$quantity"},
            itemCount: {$sum: 1}
        }
    }
]);

// 16. Calculate total cart value for each user
db.addtocarts.aggregate([
    {
        $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "product"
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user"
        }
    },
    {
        $unwind: "$product"
    },
    {
        $unwind: "$user"
    },
    {
        $group: {
            _id: "$userId",
            userName: {$first: "$user.name"},
            totalValue: {$sum: {$multiply: ["$quantity", "$product.sellingPrice"]}},
            totalItems: {$sum: "$quantity"}
        }
    },
    {
        $sort: {"totalValue": -1}
    }
]);

// ===== UPDATE QUERIES =====

// 17. Update product price
db.products.updateOne(
    {"productName": "iPhone 14 Pro"},
    {$set: {"sellingPrice": 110000}}
);

// 18. Update user role
db.users.updateOne(
    {"email": "john.doe@example.com"},
    {$set: {"role": "ADMIN"}}
);

// 19. Update cart item quantity
db.addtocarts.updateOne(
    {"userId": ObjectId("USER_ID_HERE"), "productId": ObjectId("PRODUCT_ID_HERE")},
    {$set: {"quantity": 3}}
);

// ===== DELETE QUERIES =====

// 20. Remove item from cart
db.addtocarts.deleteOne({
    "userId": ObjectId("USER_ID_HERE"),
    "productId": ObjectId("PRODUCT_ID_HERE")
});

// 21. Clear all cart items for a user
db.addtocarts.deleteMany({"userId": ObjectId("USER_ID_HERE")});

// 22. Delete a product
db.products.deleteOne({"_id": ObjectId("PRODUCT_ID_HERE")});

// ===== CLEANUP QUERIES (USE WITH CAUTION) =====

// 23. Clear all collections (WARNING: This will delete all data)
// db.users.deleteMany({});
// db.products.deleteMany({});
// db.addtocarts.deleteMany({});