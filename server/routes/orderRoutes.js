const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to generate readable Order Number
const generateOrderNumber = () => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `CZ-${randomNum}`;
};

// Helper to generate tracking number
const generateTrackingNumber = () => {
  return `TRK-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
};

// @route   POST /api/orders
// @desc    Create new order from checkout workflow
router.post('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId || 'default-session';
    const { shippingAddress, paymentMethod = 'Credit Card' } = req.body;

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address || !shippingAddress.city) {
      return res.status(400).json({ success: false, message: 'Please provide full shipping address details.' });
    }

    // Fetch active cart
    const cart = await Cart.findOne({ sessionId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: 'Your cart is empty. Add items before placing an order.' });
    }

    // Verify product stock & deduct
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (product) {
        if (product.countInStock < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for product: ${product.title}. Only ${product.countInStock} remaining.`,
          });
        }
        product.countInStock -= item.quantity;
        await product.save();
      }
    }

    // Prepare order document
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const order = new Order({
      orderNumber: generateOrderNumber(),
      sessionId,
      orderItems: cart.items,
      shippingAddress,
      paymentMethod,
      paymentResult: {
        id: `PAY-${Date.now()}`,
        status: 'COMPLETED',
        updateTime: new Date().toISOString(),
        emailAddress: shippingAddress.email,
      },
      itemsPrice: cart.subtotal,
      taxPrice: cart.taxFee,
      shippingPrice: cart.shippingFee,
      totalPrice: cart.totalPrice,
      isPaid: true,
      paidAt: new Date(),
      status: 'Processing',
      trackingNumber: generateTrackingNumber(),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });

    const createdOrder = await order.save();

    // Clear cart after successful order creation
    cart.items = [];
    cart.promoCode = '';
    cart.discount = 0;
    cart.calculateTotals();
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order: createdOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/orders
// @desc    Get user orders or list all orders
router.get('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId;
    const query = {};
    if (sessionId) {
      query.sessionId = sessionId;
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order by ID or orderNumber
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let order;

    if (id.startsWith('CZ-')) {
      order = await Order.findOne({ orderNumber: id });
    } else {
      order = await Order.findById(id);
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Processing -> Shipped -> Delivered)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.status = status || order.status;
    const updatedOrder = await order.save();

    res.json({ success: true, order: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
