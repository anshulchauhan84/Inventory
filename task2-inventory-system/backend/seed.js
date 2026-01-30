const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Models
const Inventory = require('./models/Inventory');
const User = require('./models/User');

// Sample products
const sampleProducts = [
    {
        productName: "Premium Notebook",
        category: "Stationery",
        price: 120,
        stock: 50,
        description: "High-quality spiral notebook with 200 pages, perfect for notes and sketches."
    },
    {
        productName: "Wireless Mouse",
        category: "Electronics",
        price: 850,
        stock: 25,
        description: "Ergonomic wireless mouse with 2.4GHz connectivity and long battery life."
    },
    {
        productName: "Cotton T-Shirt",
        category: "Clothing",
        price: 350,
        stock: 100,
        description: "100% cotton t-shirt, available in multiple colors. Comfortable and durable."
    },
    {
        productName: "Organic Green Tea",
        category: "Food",
        price: 250,
        stock: 75,
        description: "Premium organic green tea with natural antioxidants. Pack of 25 tea bags."
    },
    {
        productName: "Office Desk Lamp",
        category: "Electronics",
        price: 1200,
        stock: 15,
        description: "LED desk lamp with adjustable brightness and flexible arm. Energy efficient."
    },
    {
        productName: "Ballpoint Pen Set",
        category: "Stationery",
        price: 80,
        stock: 200,
        description: "Set of 5 smooth-writing ballpoint pens in assorted colors."
    },
    {
        productName: "Yoga Mat",
        category: "Other",
        price: 600,
        stock: 30,
        description: "Non-slip yoga mat with extra cushioning. Includes carrying strap."
    },
    {
        productName: "USB Flash Drive 32GB",
        category: "Electronics",
        price: 450,
        stock: 60,
        description: "High-speed USB 3.0 flash drive with 32GB storage capacity."
    },
    {
        productName: "Protein Bars Box",
        category: "Food",
        price: 800,
        stock: 40,
        description: "Box of 12 protein bars. Multiple flavors. Perfect for post-workout snack."
    },
    {
        productName: "Blue Jeans",
        category: "Clothing",
        price: 1200,
        stock: 35,
        description: "Classic fit blue jeans. Durable denim fabric. Available in multiple sizes."
    },
    {
        productName: "Desk Organizer",
        category: "Stationery",
        price: 300,
        stock: 45,
        description: "Multi-compartment desk organizer to keep your workspace tidy."
    },
    {
        productName: "Office Chair",
        category: "Furniture",
        price: 5500,
        stock: 8,
        description: "Ergonomic office chair with lumbar support and adjustable height."
    },
    {
        productName: "Bluetooth Speaker",
        category: "Electronics",
        price: 2200,
        stock: 20,
        description: "Portable bluetooth speaker with 10-hour battery life and excellent sound quality."
    },
    {
        productName: "Coffee Beans 1kg",
        category: "Food",
        price: 650,
        stock: 55,
        description: "Premium Arabica coffee beans. Rich aroma and smooth taste."
    },
    {
        productName: "Sticky Notes Pack",
        category: "Stationery",
        price: 100,
        stock: 150,
        description: "Colorful sticky notes in various sizes. Pack of 6 pads."
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected');

        // Find the first admin user (or any user) to associate products with
        let adminUser = await User.findOne({ role: 'admin' });

        if (!adminUser) {
            // If no admin exists, create one
            console.log('📝 No admin found. Creating default admin user...');
            adminUser = await User.create({
                username: 'admin',
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin'
            });
            console.log('✅ Admin user created: admin@example.com / admin123');
        } else {
            console.log(`✅ Found admin user: ${adminUser.email}`);
        }

        // Clear existing inventory
        const deleteResult = await Inventory.deleteMany({});
        console.log(`🗑️  Cleared ${deleteResult.deletedCount} existing products`);

        // Add createdBy and updatedBy to each product
        const productsWithUser = sampleProducts.map(product => ({
            ...product,
            createdBy: adminUser._id,
            updatedBy: adminUser._id
        }));

        // Insert sample products
        const products = await Inventory.insertMany(productsWithUser);
        console.log(`✅ Added ${products.length} sample products`);

        console.log('\n📊 Summary:');
        console.log(`   - Total Products: ${products.length}`);
        console.log(`   - Admin User: ${adminUser.email}`);
        console.log('\n✨ Database seeded successfully!');
        console.log('\n🚀 You can now login with:');
        console.log(`   Email: ${adminUser.email}`);
        console.log(`   Password: admin123`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run the seed function
seedDatabase();