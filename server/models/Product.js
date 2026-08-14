const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      index: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price must be non-negative'],
      index: true,
    },
    originalPrice: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
      index: true,
    },
    brand: {
      type: String,
      default: 'Cartzilla Select',
      trim: true,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
      index: true,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 10,
      min: 0,
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required'],
    },
    gallery: [{
      type: String,
    }],
    tags: [{
      type: String,
      index: true,
    }],
    specs: {
      type: Map,
      of: String,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isBestseller: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// MongoDB Schemas & Indexes for Efficient Data Storage and Retrieval:
// 1. Text Index for fast product search across title, description, category, and tags
productSchema.index(
  { title: 'text', description: 'text', category: 'text', tags: 'text' },
  { weights: { title: 10, category: 5, tags: 3, description: 1 }, name: 'ProductTextSearchIndex' }
);

// 2. Compound Indexes for common multi-facet filter queries (e.g. filter by category + price, or rating + creation date)
productSchema.index({ category: 1, price: 1 });
productSchema.index({ category: 1, rating: -1 });
productSchema.index({ price: 1, rating: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
