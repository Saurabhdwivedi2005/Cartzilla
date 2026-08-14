import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product, onQuickView, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />

        <div className="product-badges">
          {product.isBestseller && <span className="badge-bestseller">Bestseller</span>}
          <span className="badge-category">{product.category}</span>
        </div>

        <button className="quick-view-overlay-btn" onClick={() => onQuickView(product)}>
          <Eye size={14} /> Quick View
        </button>
      </div>

      <div className="product-content">
        <h4 className="product-title" title={product.title}>{product.title}</h4>
        <p className="product-description-snippet">{product.description}</p>

        <div className="product-rating-row">
          <div className="star-rating">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontWeight: 700, fontSize: '0.85rem', marginLeft: '3px', color: 'var(--text-primary)' }}>
              {product.rating.toFixed(1)}
            </span>
          </div>
          <span className="reviews-count">({product.numReviews} reviews)</span>
        </div>

        <div className="product-footer">
          <div className="price-display">
            <span className="current-price">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product._id)}
            disabled={product.countInStock <= 0}
            title={product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
          >
            <ShoppingCart size={15} />
            <span>{product.countInStock > 0 ? 'Add' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
