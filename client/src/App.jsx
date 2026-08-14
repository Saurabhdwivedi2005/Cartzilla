import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import SchemaInspectorModal from './components/SchemaInspectorModal';
import { Sparkles, ShoppingBag, Database } from 'lucide-react';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(localStorage.getItem('cartzilla_theme') || 'light');

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Catalog Data
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  // Cart & Order State
  const [cart, setCart] = useState(null);
  const [sessionId] = useState(() => {
    let id = localStorage.getItem('cartzilla_session');
    if (!id) {
      id = 'session-' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('cartzilla_session', id);
    }
    return id;
  });

  // Modal Visibility States
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [isSchemaInspectorOpen, setIsSchemaInspectorOpen] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  // Configure Axios defaults with session header
  axios.defaults.headers.common['x-session-id'] = sessionId;

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('cartzilla_theme', nextTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Fetch Categories
  const fetchCategories = useCallback(async () => {
    try {
      const res = await axios.get('/api/products/categories');
      if (res.data.success) {
        setCategories(res.data.categories);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, []);

  // Fetch Products based on search & multi-facet filters
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        q: searchTerm,
        category: selectedCategory,
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
        minRating: minRating > 0 ? minRating : undefined,
        inStock: inStockOnly ? 'true' : undefined,
        sort: sortBy,
      };

      const res = await axios.get('/api/products', { params });
      if (res.data.success) {
        setProducts(res.data.products);
        setTotalProducts(res.data.total);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, priceRange, minRating, inStockOnly, sortBy]);

  // Fetch Cart
  const fetchCart = useCallback(async () => {
    try {
      const res = await axios.get('/api/cart');
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchCart();
  }, [fetchCategories, fetchCart]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Cart Operations
  const handleAddToCart = async (productId, quantity = 1) => {
    try {
      const res = await axios.post('/api/cart/items', { productId, quantity });
      if (res.data.success) {
        setCart(res.data.cart);
        setIsCartOpen(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add item to cart');
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    try {
      const res = await axios.put(`/api/cart/items/${productId}`, { quantity });
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const res = await axios.delete(`/api/cart/items/${productId}`);
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  const handleApplyPromo = async (code) => {
    try {
      const res = await axios.post('/api/cart/promo', { code });
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid promo code');
    }
  };

  const handleClearCart = async () => {
    try {
      const res = await axios.delete('/api/cart');
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (err) {
      console.error('Error clearing cart:', err);
    }
  };

  // Submit Checkout Order
  const handleSubmitOrder = async (orderPayload) => {
    setOrderSubmitting(true);
    try {
      const res = await axios.post('/api/orders', orderPayload);
      if (res.data.success) {
        setPlacedOrder(res.data.order);
        setIsCheckoutOpen(false);
        fetchCart();
        fetchProducts(); // Refresh stock counts
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to process order checkout');
    } finally {
      setOrderSubmitting(false);
    }
  };

  // Reset all sidebar filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setPriceRange({ min: '', max: '' });
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const totalCartCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="app-layout">
      {/* Header Navigation */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrderHistoryOpen(true)}
        onOpenSchemaInspector={() => setIsSchemaInspectorOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Hero Showcase Banner */}
      {!searchTerm && selectedCategory === 'All' && (
        <HeroBanner onExploreClick={() => {
          const catalogElem = document.getElementById('catalog-section');
          if (catalogElem) catalogElem.scrollIntoView({ behavior: 'smooth' });
        }} />
      )}

      {/* Main E-Commerce Dashboard */}
      <main id="catalog-section" className="dashboard-layout">
        {/* Multi-facet Filter Sidebar */}
        <FilterSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          minRating={minRating}
          setMinRating={setMinRating}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          onResetFilters={handleResetFilters}
        />

        {/* Product Catalog Grid */}
        <section className="catalog-main">
          <div className="catalog-header">
            <div className="catalog-results-info">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
              <span> ({totalProducts} items found)</span>
            </div>

            <div className="catalog-sort-wrapper">
              <label className="sort-label">Sort By:</label>
              <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured & Bestsellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} style={{ height: '320px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-catalog">
              <ShoppingBag className="empty-catalog-icon" />
              <h3>No products match your search or filter parameters</h3>
              <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem', fontSize: '0.9rem' }}>
                Try adjusting your price range, clearing keywords, or selecting a different category.
              </p>
              <button className="btn-primary" onClick={handleResetFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Floating Action Button for MongoDB Schemas & Indexes Inspector */}
      <button className="schema-inspector-fab" onClick={() => setIsSchemaInspectorOpen(true)}>
        <Database size={18} /> MongoDB Schemas & Indexes
      </button>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onSubmitOrder={handleSubmitOrder}
        isLoading={orderSubmitting}
      />

      <OrderSuccessModal
        order={placedOrder}
        onClose={() => setPlacedOrder(null)}
      />

      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
      />

      <SchemaInspectorModal
        isOpen={isSchemaInspectorOpen}
        onClose={() => setIsSchemaInspectorOpen(false)}
        onReseedComplete={() => {
          fetchCategories();
          fetchProducts();
        }}
      />
    </div>
  );
}
