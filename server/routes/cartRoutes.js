const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to get or create cart by sessionId
const getOrCreateCart = async (sessionId) => {
  let cart = await Cart.findOne({ sessionId });
  if (!cart) {
    cart = new Cart({ sessionId, items: [] });
    cart.calculateTotals();
    await cart.save();
  }
  return cart;
};

// @route   GET /api/cart
// @desc    Get active cart
router.get('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'default-session';
    const cart = await getOrCreateCart(sessionId);
    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/cart/items
// @desc    Add product to cart or increment quantity
router.post('/items', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId || 'default-session';
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (product.countInStock < quantity) {
      return res.status(400).json({ success: false, message: 'Requested quantity exceeds available stock' });
    }

    const cart = await getOrCreateCart(sessionId);

    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
      cart.items[existingIndex].subtotal = cart.items[existingIndex].quantity * cart.items[existingIndex].price;
    } else {
      cart.items.push({
        product: product._id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: Number(quantity),
        subtotal: product.price * Number(quantity),
      });
    }

    cart.calculateTotals();
    await cart.save();

    res.json({ success: true, cart, message: `${product.title} added to cart!` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/cart/items/:productId
// @desc    Update quantity of item in cart
router.put('/items/:productId', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId || 'default-session';
    const { quantity } = req.body;
    const { productId } = req.params;

    if (quantity <= 0) {
      return res.status(400).json({ success: false, message: 'Quantity must be greater than 0' });
    }

    const cart = await getOrCreateCart(sessionId);
    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    cart.items[itemIndex].quantity = Number(quantity);
    cart.items[itemIndex].subtotal = cart.items[itemIndex].price * Number(quantity);

    cart.calculateTotals();
    await cart.save();

    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/cart/items/:productId
// @desc    Remove an item from cart
router.delete('/items/:productId', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'default-session';
    const { productId } = req.params;

    const cart = await getOrCreateCart(sessionId);
    cart.items = cart.items.filter((item) => item.product.toString() !== productId);

    cart.calculateTotals();
    await cart.save();

    res.json({ success: true, cart, message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/cart/promo
// @desc    Apply discount promo code
router.post('/promo', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId || 'default-session';
    const { code } = req.body;

    const cart = await getOrCreateCart(sessionId);
    const cleanCode = (code || '').trim().toUpperCase();

    if (cleanCode === 'CARTZILLA10') {
      cart.promoCode = 'CARTZILLA10';
      cart.discount = Math.round(cart.subtotal * 0.1 * 100) / 100;
    } else if (cleanCode === 'SAVE20') {
      cart.promoCode = 'SAVE20';
      cart.discount = Math.round(cart.subtotal * 0.2 * 100) / 100;
    } else {
      return res.status(400).json({ success: false, message: 'Invalid promo code. Try CARTZILLA10 for 10% off!' });
    }

    cart.calculateTotals();
    await cart.save();

    res.json({ success: true, cart, message: `Promo code ${cleanCode} applied!` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/cart
// @desc    Clear active cart
router.delete('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'default-session';
    const cart = await getOrCreateCart(sessionId);
    cart.items = [];
    cart.promoCode = '';
    cart.discount = 0;
    cart.calculateTotals();
    await cart.save();

    res.json({ success: true, cart, message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
