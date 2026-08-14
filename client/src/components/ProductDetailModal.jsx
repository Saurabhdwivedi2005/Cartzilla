import React, { useState } from 'react';
import { X, Star, ShoppingCart, Shield, Truck, RefreshCw } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedImg, setSelectedImg] = useState(product?.image);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const galleryImages = product.gallery && product.gallery.length > 0
    ? [product.image, ...product.gallery.filter(g => g !== product.image)]
    : [product.image];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.15rem' }}>Product Details</h3>
          <button onClick={onClose} className="close-drawer-btn"><X size={20} /></button>
        </div>

        <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Gallery Column */}
          <div>
            <div style={{ width: '100%', height: '280px', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--bg-secondary)', marginBottom: '0.8rem' }}>
              <img src={selectedImg || product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(img)}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: selectedImg === img ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                  }}
                >
                  <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
              {product.category} • {product.brand}
            </span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>{product.title}</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Star size={16} fill="#f59e0b" color="#f59e0b" />
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{product.rating.toFixed(1)}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({product.numReviews} customer reviews)</span>
            </div>

            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              ${product.price.toFixed(2)}
              {product.originalPrice > product.price && (
                <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '0.5rem' }}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: 1.5 }}>
              {product.description}
            </p>

            {/* Specifications Map */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <div style={{ background: 'var(--bg-secondary)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.2rem' }}>
                <h5 style={{ fontSize: '0.82rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Technical Specs</h5>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', fontSize: '0.82rem' }}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key}>
                      <span style={{ color: 'var(--text-muted)' }}>{key}: </span>
                      <span style={{ fontWeight: 600 }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add Button */}
            <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div className="quantity-control-group" style={{ padding: '0.3rem 0.6rem' }}>
                <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span className="qty-display" style={{ minWidth: '30px', textAlign: 'center' }}>{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(Math.min(product.countInStock, quantity + 1))}>+</button>
              </div>

              <button
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => {
                  onAddToCart(product._id, quantity);
                  onClose();
                }}
                disabled={product.countInStock <= 0}
              >
                <ShoppingCart size={18} /> Add to Cart (${(product.price * quantity).toFixed(2)})
              </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.2rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-light)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <span><Truck size={14} inline /> Fast Shipping</span>
              <span><Shield size={14} inline /> Authentic Product</span>
              <span><RefreshCw size={14} inline /> 30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
