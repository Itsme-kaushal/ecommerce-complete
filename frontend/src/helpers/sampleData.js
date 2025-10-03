// Sample product data that matches the backend seed data structure
// This can be used for frontend development and testing

export const sampleProductData = [
    {
        _id: "sample1",
        productName: "iPhone 14 Pro",
        brandName: "Apple",
        category: "mobiles",
        productImage: [
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
        ],
        description: "Latest iPhone with A16 Bionic chip and Pro camera system",
        price: 120000,
        sellingPrice: 115000
    },
    {
        _id: "sample2",
        productName: "Samsung Galaxy S23 Ultra",
        brandName: "Samsung",
        category: "mobiles",
        productImage: [
            "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",
            "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400"
        ],
        description: "Premium Samsung smartphone with S Pen, 200MP camera, and 5000mAh battery",
        price: 125000,
        sellingPrice: 118000
    },
    {
        _id: "sample3",
        productName: "MacBook Pro M2 14-inch",
        brandName: "Apple",
        category: "laptops",
        productImage: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
        ],
        description: "Powerful laptop with M2 Pro chip, Liquid Retina XDR display, and up to 22 hours battery life",
        price: 200000,
        sellingPrice: 195000
    },
    {
        _id: "sample4",
        productName: "Dell XPS 13 Plus",
        brandName: "Dell",
        category: "laptops",
        productImage: [
            "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
            "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400"
        ],
        description: "Premium ultrabook with 12th Gen Intel Core processors and stunning OLED display option",
        price: 140000,
        sellingPrice: 135000
    },
    {
        _id: "sample5",
        productName: "Sony WH-1000XM5",
        brandName: "Sony",
        category: "earphones",
        productImage: [
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400"
        ],
        description: "Industry-leading noise canceling headphones with 30-hour battery life",
        price: 35000,
        sellingPrice: 30000
    },
    {
        _id: "sample6",
        productName: "AirPods Pro (2nd Gen)",
        brandName: "Apple",
        category: "earphones",
        productImage: [
            "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400"
        ],
        description: "Wireless earbuds with active noise cancellation and spatial audio",
        price: 25000,
        sellingPrice: 22000
    },
    {
        _id: "sample7",
        productName: "iPad Pro 12.9-inch M2",
        brandName: "Apple",
        category: "tablets",
        productImage: [
            "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
            "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400"
        ],
        description: "Most advanced iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil hover",
        price: 110000,
        sellingPrice: 105000
    },
    {
        _id: "sample8",
        productName: "Samsung Neo QLED 65\" 4K TV",
        brandName: "Samsung",
        category: "televisions",
        productImage: [
            "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=400",
            "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400"
        ],
        description: "Premium 4K Neo QLED Smart TV with Quantum HDR and Object Tracking Sound",
        price: 180000,
        sellingPrice: 170000
    },
    {
        _id: "sample9",
        productName: "Canon EOS R5",
        brandName: "Canon",
        category: "camera",
        productImage: [
            "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
            "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400"
        ],
        description: "Professional mirrorless camera with 45MP sensor and 8K video recording",
        price: 350000,
        sellingPrice: 340000
    },
    {
        _id: "sample10",
        productName: "Nintendo Switch OLED",
        brandName: "Nintendo",
        category: "gaming",
        productImage: [
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
            "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400"
        ],
        description: "Portable gaming console with vibrant OLED screen and enhanced audio",
        price: 35000,
        sellingPrice: 33000
    }
];

// Sample user data that matches the backend structure
export const sampleUserData = [
    {
        _id: "user1",
        name: "John Doe",
        email: "john.doe@example.com",
        role: "GENERAL",
        profilePic: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
        _id: "user2",
        name: "Jane Smith",
        email: "jane.smith@example.com",
        role: "GENERAL",
        profilePic: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
    },
    {
        _id: "user3",
        name: "Admin User",
        email: "admin@example.com",
        role: "ADMIN",
        profilePic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    }
];

// Sample cart data structure
export const sampleCartData = [
    {
        _id: "cart1",
        productId: "sample1",
        quantity: 1,
        userId: "user1",
        createdAt: "2025-10-03T10:00:00.000Z",
        updatedAt: "2025-10-03T10:00:00.000Z"
    },
    {
        _id: "cart2",
        productId: "sample2",
        quantity: 2,
        userId: "user1",
        createdAt: "2025-10-03T10:00:00.000Z",
        updatedAt: "2025-10-03T10:00:00.000Z"
    }
];

// Category mapping that matches the seed data
export const categoryMapping = {
    mobiles: {
        label: "Mobiles",
        icon: "📱",
        description: "Latest smartphones and mobile devices"
    },
    laptops: {
        label: "Laptops",
        icon: "💻",
        description: "High-performance laptops and notebooks"
    },
    earphones: {
        label: "Earphones",
        icon: "🎧",
        description: "Headphones, earbuds and audio devices"
    },
    tablets: {
        label: "Tablets",
        icon: "📲",
        description: "iPads, Android tablets and e-readers"
    },
    televisions: {
        label: "Televisions",
        icon: "📺",
        description: "Smart TVs, LED, OLED and 4K displays"
    },
    camera: {
        label: "Camera",
        icon: "📷",
        description: "Digital cameras, lenses and photography equipment"
    },
    gaming: {
        label: "Gaming",
        icon: "🎮",
        description: "Gaming consoles, controllers and accessories"
    }
};

// Brand mapping for consistent brand display
export const brandMapping = {
    Apple: {
        logo: "🍎",
        description: "Premium technology products"
    },
    Samsung: {
        logo: "📱",
        description: "Innovative electronics and displays"
    },
    Dell: {
        logo: "💻",
        description: "Professional computing solutions"
    },
    Sony: {
        logo: "🎧",
        description: "Entertainment and electronics"
    },
    Canon: {
        logo: "📷",
        description: "Imaging and optical products"
    },
    Nintendo: {
        logo: "🎮",
        description: "Gaming and entertainment systems"
    }
};

export default {
    sampleProductData,
    sampleUserData,
    sampleCartData,
    categoryMapping,
    brandMapping
};