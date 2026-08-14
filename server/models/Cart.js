const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  title: String,
  price: Number,
  image: String,
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1'],
    default: 1,
  },
  subtotal: Number,
});

const cartSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    items: [cartItemSchema],
    subtotal: {
      type: Number,
      default: 0,
    },
    taxFee: {
      type: Number,
      default: 0,
    },
    shippingFee: {
      type: Number,
      default: 0,
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
    promoCode: {
      type: String,
      default: '',
    },
    discount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Method to recalculate cart metrics
cartSchema.methods.calculateTotals = function () {
  this.subtotal = this.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  this.taxFee = Math.round(this.subtotal * 0.08 * 100) / 100; // 8% tax rate
  this.shippingFee = this.subtotal > 100 || this.subtotal === 0 ? 0 : 15.0; // Free shipping over $100
  const total = this.subtotal + this.taxFee + this.shippingFee - (this.discount || 0);
  this.totalPrice = Math.max(0, Math.round(total * 100) / 100);
};

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;
