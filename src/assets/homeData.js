
const createProduct = (
    id,
    name,
    price,
    oldPrice,
    discount,
    image,
    category,
    description
) => ({
    _id: String(id),
    name,
    title: name,
    description,
    price,
    oldPrice,
    discount,
    image,
    category,
    color: ["black", "white", "red"],
    sizes: ["S", "M", "L", "XL"],
    date: 1716659645448 + id * 86400000,
    Tag: `BL-${id}`,
    Qty: 100 + id * 5,
    sold: 20 + id * 5,
    dalavary: "Enjoy Cash on Delivery",
    warinty: "Easy Returns and Exchanges within 7 days",
    quantityInfo: "High Quality | Durable | Easy to Use",
});

// 60 UNIQUE PRODUCT IMAGES
const productImages = [
    // Daily Deals 1-20
    "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500",
    "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
    "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500",
    "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=501",

    // Flash Sale 21-40
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=501",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=501",
    "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500",
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",

    // Top Ranking 41-60
    "https://images.unsplash.com/photo-1523275335684-37898b6baf31?w=500",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30f?w=500",
    "https://images.unsplash.com/photo-1583394838336-acd977736f91?w=500",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
    "https://images.unsplash.com/photo-1600087626014-e652e18bbff2?w=500",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=500",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
    "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=500",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8c?w=500",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
];

// 60 UNIQUE PRODUCTS
const productData = [
    // DAILY DEALS
    ["Modern Multi Layer Shoe Rack", 502, 725, 31, "Home & Living"],
    ["Digital Camera With Tripod", 824, 1351, 39, "Electronics"],
    ["Stainless Steel Vacuum Flask", 419, 590, 29, "Home & Living"],
    ["Portable Wireless Speaker", 650, 956, 32, "Electronics"],
    ["Smart LED Table Lamp", 550, 846, 35, "Home & Living"],
    ["K9 Dual Wireless Microphone", 355, 910, 61, "Electronics"],
    ["Professional Hair Trimmer", 590, 1000, 41, "Beauty"],
    ["Wireless Bluetooth Headphone", 890, 1290, 31, "Electronics"],
    ["Premium Smart Watch", 1200, 1600, 25, "Electronics"],
    ["Fashion Running Shoes", 750, 1071, 30, "Fashion"],
    ["Women's Casual Sandals", 450, 563, 20, "Fashion"],
    ["Professional Digital Camera", 1500, 2308, 35, "Electronics"],
    ["Luxury Perfume Collection", 680, 1133, 40, "Beauty"],
    ["Premium Beauty Skin Care Set", 520, 722, 28, "Beauty"],
    ["Classic Fashion Watch", 950, 1418, 33, "Fashion"],
    ["Modern Women's Handbag", 1100, 2000, 45, "Fashion"],
    ["Comfortable Sports Sneakers", 850, 1214, 30, "Fashion"],
    ["Modern Home Chair", 2200, 2933, 25, "Home & Living"],
    ["Smart Fitness Watch", 1350, 2177, 38, "Electronics"],
    ["Wireless Gaming Headset", 990, 1707, 42, "Electronics"],

    // FLASH SALE
    ["Premium Cotton T-Shirt", 350, 500, 30, "Fashion"],
    ["Men's Casual Denim Jacket", 1250, 1800, 31, "Fashion"],
    ["Sport Running Sneakers", 780, 1200, 35, "Fashion"],
    ["Women's Fashion High Heels", 950, 1450, 34, "Fashion"],
    ["Professional Makeup Kit", 650, 1000, 35, "Beauty"],
    ["Organic Face Care Package", 550, 850, 35, "Beauty"],
    ["Luxury Makeup Brush Set", 420, 650, 35, "Beauty"],
    ["Vitamin C Skin Serum", 390, 600, 35, "Beauty"],
    ["Premium Sunglasses", 450, 750, 40, "Fashion"],
    ["Women's Leather Wallet", 380, 550, 31, "Fashion"],
    ["Travel Laptop Backpack", 850, 1250, 32, "Fashion"],
    ["Executive Office Notebook", 180, 280, 36, "Stationery"],
    ["Modern Decorative Vase", 520, 780, 33, "Home & Living"],
    ["Luxury Living Room Sofa", 8500, 12000, 29, "Home & Living"],
    ["Comfortable Bedroom Mattress", 4200, 6000, 30, "Home & Living"],
    ["Modern Home Furniture Set", 3500, 5000, 30, "Home & Living"],
    ["Women's Summer Dress", 750, 1100, 32, "Fashion"],
    ["Elegant Party Wear Dress", 1250, 1900, 34, "Fashion"],
    ["Premium Women's Fashion Coat", 1800, 2600, 31, "Fashion"],
    ["Classic Casual Outfit", 950, 1400, 32, "Fashion"],

    // TOP RANKING
    ["Premium Luxury Wrist Watch", 1450, 2200, 34, "Fashion"],
    ["Latest Android Smartphone", 12500, 16000, 22, "Electronics"],
    ["Professional Laptop Computer", 45000, 55000, 18, "Electronics"],
    ["Studio Wireless Headphones", 1850, 2500, 26, "Electronics"],
    ["Premium Bluetooth Earbuds", 1250, 1800, 31, "Electronics"],
    ["Noise Cancelling Headphones", 3200, 4500, 29, "Electronics"],
    ["Slim Design Laptop", 52000, 65000, 20, "Electronics"],
    ["Smart Mobile Phone", 15500, 19500, 21, "Electronics"],
    ["Wireless Charging Earbuds", 990, 1450, 32, "Electronics"],
    ["Portable Mini Projector", 4500, 6000, 25, "Electronics"],
    ["Women's Fashion Collection", 1250, 1800, 31, "Fashion"],
    ["Elegant Women's Blouse", 650, 950, 32, "Fashion"],
    ["Premium Women's Clothing", 1450, 2100, 31, "Fashion"],
    ["Modern Designer Shirt", 850, 1250, 32, "Fashion"],
    ["Stylish Women's Outfit", 1600, 2300, 30, "Fashion"],
    ["Luxury Fashion Collection", 2200, 3200, 31, "Fashion"],
    ["Premium Leather Shoes", 1800, 2600, 31, "Fashion"],
    ["Men's Premium Casual Shirt", 950, 1400, 32, "Fashion"],
    ["Designer Fashion Sunglasses", 750, 1100, 32, "Fashion"],
    ["Premium UV Protection Glasses", 1100, 1600, 31, "Fashion"],
];

// Create all 60 products
const allProducts = productData.map((item, index) => {
    const [name, price, oldPrice, discount, category] = item;

    const id = index + 1;

    return createProduct(
        id,
        name,
        price,
        oldPrice,
        discount,
        productImages[index],
        category,
        `${name} with premium quality, modern design and excellent performance.`
    );
});

// 20 Daily Deals (IDs 1-20)
export const dailyDeals = allProducts.slice(0, 20);

// 20 Flash Sale Products (IDs 21-40)
export const flashSale = allProducts.slice(20, 40);

// 20 Top Ranking Products (IDs 41-60)
export const rankingData = allProducts.slice(40, 60);

// Shop Categories
export const shopCategories = [
    { id: 1, name: "12.12 Sale", icon: "🎁" },
    { id: 2, name: "Choice", icon: "⭐" },
    { id: 3, name: "Official Mobile", icon: "📱" },
    { id: 4, name: "DarazLook", icon: "👕" },
    { id: 5, name: "Beauty", icon: "💄" },
    { id: 6, name: "Electronics", icon: "🎧" },
    { id: 7, name: "Home & Living", icon: "🏠" },
];
