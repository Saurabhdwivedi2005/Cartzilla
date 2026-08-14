const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const seedProducts = require('../seed/seeder');

// @route   GET /api/products
// @desc    Fetch products with search, multi-facet filtering, sorting, pagination
router.get('/', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, minRating, inStock, featured, sort, page = 1, limit = 12 } = req.query;

    const query = {};

    // 1. Text Search utilizing MongoDB Text Index
    if (q && q.trim() !== '') {
      query.$text = { $search: q.trim() };
    }

    // 2. Multi-Facet Filtering
    if (category && category !== 'All') {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    if (inStock === 'true') {
      query.countInStock = { $gt: 0 };
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    // 3. Sorting logic
    let sortOptions = {};
    if (q && !sort) {
      // Sort by text search relevance score if query is present
      sortOptions = { score: { $meta: 'textScore' } };
    } else {
      switch (sort) {
        case 'price-asc':
          sortOptions = { price: 1 };
          break;
        case 'price-desc':
          sortOptions = { price: -1 };
          break;
        case 'rating':
          sortOptions = { rating: -1, numReviews: -1 };
          break;
        case 'newest':
          sortOptions = { createdAt: -1 };
          break;
        default:
          sortOptions = { isFeatured: -1, createdAt: -1 };
      }
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    let mongoQuery = Product.find(query);
    if (q && !sort) {
      mongoQuery = mongoQuery.select({ score: { $meta: 'textScore' } });
    }

    const totalProducts = await Product.countDocuments(query);
    const products = await mongoQuery.sort(sortOptions).skip(skip).limit(limitNum);

    res.json({
      success: true,
      total: totalProducts,
      page: pageNum,
      pages: Math.ceil(totalProducts / limitNum),
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/products/categories
// @desc    Get list of product categories with counts
router.get('/categories', async (req, res) => {
  try {
    const categoriesWithCount = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const totalCount = await Product.countDocuments();

    res.json({
      success: true,
      categories: [
        { name: 'All', count: totalCount },
        ...categoriesWithCount.map((c) => ({ name: c._id, count: c.count })),
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/products/schema-indexes
// @desc    Inspect MongoDB schemas and index metadata
router.get('/schema-indexes', async (req, res) => {
  try {
    const indexes = await Product.collection.getIndexes();
    res.json({
      success: true,
      collection: 'products',
      schemaFields: [
        'title (String, indexed)',
        'description (String)',
        'price (Number, indexed)',
        'category (String, indexed)',
        'rating (Number, indexed)',
        'countInStock (Number)',
        'tags (Array, indexed)',
        'isFeatured (Boolean, indexed)',
      ],
      indexes,
    });
  } catch (error) {
    res.json({
      success: true,
      collection: 'products',
      message: 'Schema active. Index stats available once MongoDB instance synced.',
      definedIndexes: Product.schema.indexes(),
    });
  }
});

// @route   POST /api/products/seed
// @desc    Reseed products database
router.post('/seed', async (req, res) => {
  try {
    const products = await seedProducts();
    res.json({ success: true, message: 'Database reseeded successfully!', count: products.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/products/:id
// @desc    Get product details by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Invalid product ID' });
  }
});

// @route   POST /api/products
// @desc    Add a new product
router.post('/', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, product: savedProduct });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
