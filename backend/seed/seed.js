require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Product = require('../src/models/Product');
const Review = require('../src/models/Review');
const logger = require('../src/config/logger');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info('MongoDB Connected for seeding');

    await User.deleteMany({});
    await Product.deleteMany({});
    await Review.deleteMany({});
    logger.info('Cleared existing data');

    const users = await User.create([
      {
        name: 'John Seller',
        email: 'seller@example.com',
        passwordHash: 'Password123',
        role: 'seller',
        phone: '+1234567890',
      },
      {
        name: 'Jane Technician',
        email: 'technician@example.com',
        passwordHash: 'Password123',
        role: 'technician',
        phone: '+1234567891',
      },
      {
        name: 'Bob Buyer',
        email: 'buyer@example.com',
        passwordHash: 'Password123',
        role: 'buyer',
        phone: '+1234567892',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        passwordHash: 'Password123',
        role: 'admin',
        phone: '+1234567893',
      },
    ]);

    logger.info('Created demo users');

    const [seller, technician] = users;

    const products = [];
    const categories = ['electronics', 'furniture', 'vehicles', 'appliances', 'tools'];
    const statuses = ['pending', 'approved', 'approved', 'approved'];

    for (let i = 1; i <= 10; i++) {
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const product = {
        sellerId: seller._id,
        title: `Sample Product ${i}`,
        description: `This is a detailed description for sample product ${i}. It includes all the necessary information about the product condition, features, and specifications.`,
        category: categories[Math.floor(Math.random() * categories.length)],
        originalPrice: Math.floor(Math.random() * 900) + 100,
        status,
        images: [
          {
            url: `https://via.placeholder.com/400x300?text=Product+${i}`,
            publicId: `sample_${i}`,
          },
        ],
      };

      if (status === 'approved') {
        product.technicianId = technician._id;
        product.suggestedPrice = product.originalPrice * 0.8;
      }

      products.push(product);
    }

    const createdProducts = await Product.create(products);
    logger.info('Created sample products');

    const reviews = [];
    for (const product of createdProducts) {
      if (product.status === 'approved') {
        reviews.push({
          productId: product._id,
          technicianId: technician._id,
          reportText: `Technical review for ${product.title}: Product is in good condition with minor wear. All functionality verified and tested. Recommended for purchase.`,
          verifiedImages: [
            {
              url: `https://via.placeholder.com/400x300?text=Verified+${product.title}`,
              publicId: `verified_${product._id}`,
            },
          ],
          suggestedPrice: product.suggestedPrice,
        });
      }
    }

    if (reviews.length > 0) {
      await Review.create(reviews);
      logger.info('Created sample reviews');
    }

    logger.info('Seed completed successfully!');
    logger.info('\nDemo accounts:');
    logger.info('Seller: seller@example.com / Password123');
    logger.info('Technician: technician@example.com / Password123');
    logger.info('Buyer: buyer@example.com / Password123');
    logger.info('Admin: admin@example.com / Password123');

    process.exit(0);
  } catch (error) {
    logger.error(`Seed error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
