import React from 'react';
import { SlidersHorizontal, RotateCcw, Star } from 'lucide-react';

export default function FilterSidebar({
  categories,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  inStockOnly,
  setInStockOnly,
  onResetFilters,
}) {
  return (
    <aside className="filter-sidebar">
      <div className="sidebar-header">
        <h3 className="sidebar-title">
          <SlidersHorizontal size={18} /> Filters
        </h3>
        <button className="clear-filters-btn" onClick={onResetFilters}>
          <RotateCcw size={14} style={{ display: 'inline', marginRight: '3px' }} /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Categories</h4>
        <ul className="category-list">
          {categories.map((cat) => (
            <li key={cat.name}>
              <button
                className={`category-item-btn ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                <span>{cat.name}</span>
                <span className="category-count">{cat.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Price Range ($)</h4>
        <div className="price-range-inputs">
          <input
            type="number"
            placeholder="Min"
            className="price-input"
            value={priceRange.min}
            onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
          />
          <span style={{ color: 'var(--text-muted)' }}>-</span>
          <input
            type="number"
            placeholder="Max"
            className="price-input"
            value={priceRange.max}
            onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
          />
        </div>
      </div>

      {/* Minimum Rating Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Customer Rating</h4>
        <div className="rating-filter-options">
          {[
            { label: 'All Ratings', value: 0 },
            { label: '4.5★ & Above', value: 4.5 },
            { label: '4.0★ & Above', value: 4.0 },
          ].map((item) => (
            <button
              key={item.value}
              className={`rating-option-btn ${minRating === item.value ? 'active' : ''}`}
              onClick={() => setMinRating(item.value)}
            >
              <Star size={14} fill={item.value > 0 ? '#f59e0b' : 'none'} color="#f59e0b" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div className="filter-group">
        <label className="toggle-switch-label">
          <span>In Stock Only</span>
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
        </label>
      </div>
    </aside>
  );
}
