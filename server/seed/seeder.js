const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const sampleProducts = require('./seedData');

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    console.log('Clearing existing product catalog...');
    await Product.deleteMany();

    console.log('Seeding sample products...');
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`[Seed Success]: Successfully populated ${createdProducts.length} products with schema indexes.`);

    return createdProducts;
  } catch (error) {
    console.error('Error during product seeding:', error.message);
    throw error;
  }
};

if (require.main === module) {
  seedProducts().then(() => process.exit(0)).catch(() => process.exit(1));
}

module.exports = seedProducts;
