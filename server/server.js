const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const seedProducts = require('./seed/seeder');

const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Connect to Database & Seed automatically if empty
connectDB().then(async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('[Auto-Seed]: No products detected in MongoDB collection. Seeding initial catalog...');
      await seedProducts();
    }
  } catch (err) {
    console.error('Auto-seed failed:', err.message);
  }
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'OK',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
    mongodb: process.env.MONGODB_URI ? 'Configured (Atlas / Memory Fallback)' : 'Memory Fallback Active',
  });
});

// Default Root API route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Cartzilla MERN Stack RESTful API Server',
    endpoints: {
      products: '/api/products',
      categories: '/api/products/categories',
      schemaIndexes: '/api/products/schema-indexes',
      cart: '/api/cart',
      orders: '/api/orders',
      health: '/api/health',
    },
  });
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`================================================`);
  console.log(` Cartzilla Express Server running on port ${PORT}`);
  console.log(` API Health: http://localhost:${PORT}/api/health`);
  console.log(`================================================`);
});
