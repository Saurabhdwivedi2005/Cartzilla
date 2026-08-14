import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, Tag } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onClearCart,
  onProceedToCheckout,
}) {
  const [promoCodeInput, setPromoCodeInput] = useState('');

  if (!isOpen) return null;

  const items = cart?.items || [];

  return (
    <>
      <div className={`cart-drawer-backdrop ${isOpen ? 'active' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${isOpen ? 'active' : ''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">
            <ShoppingBag size={20} /> Your Shopping Cart ({items.length})
          </h3>
          <button className="close-drawer-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', color: 'var(--text-muted)' }}>
              <ShoppingBag size={50} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <h4>Your cart is empty</h4>
              <p style={{ fontSize: '0.88rem', marginTop: '0.4rem' }}>Explore our tech catalog and add your favorite items!</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item-card" key={item.product}>
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-details">
                  <h5 className="cart-item-title">{item.title}</h5>
                  <div className="cart-item-price">${item.price.toFixed(2)}</div>

                  <div className="cart-item-actions">
                    <div className="quantity-control-group">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.product, Math.max(1, item.quantity - 1))}
                      >
                        -
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.product, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-item-btn"
                      onClick={() => onRemoveItem(item.product)}
                      title="Remove item"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            {/* Promo Code Input */}
            <div className="promo-code-box">
              <input
                type="text"
                className="promo-input"
                placeholder="Promo Code (e.g. CARTZILLA10)"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
              />
              <button
                className="apply-promo-btn"
                onClick={() => {
                  if (promoCodeInput) {
                    onApplyPromo(promoCodeInput);
                    setPromoCodeInput('');
                  }
                }}
              >
                Apply
              </button>
            </div>

            {cart?.promoCode && (
              <div style={{ fontSize: '0.8rem', color: 'var(--emerald-accent)', marginBottom: '0.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Tag size={12} /> Promo code {cart.promoCode} applied! (-${cart.discount?.toFixed(2)})
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cart?.subtotal?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${cart?.taxFee?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>{cart?.shippingFee === 0 ? <strong style={{ color: 'var(--emerald-accent)' }}>FREE</strong> : `$${cart?.shippingFee?.toFixed(2)}`}</span>
            </div>

            <div className="summary-row total">
              <span>Order Total</span>
              <span>${cart?.totalPrice?.toFixed(2) || '0.00'}</span>
            </div>

            <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.2rem' }}>
              <button className="btn-outline" style={{ flex: 0.35, justifyContent: 'center' }} onClick={onClearCart}>
                Clear
              </button>
              <button
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
              >
                Checkout <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
