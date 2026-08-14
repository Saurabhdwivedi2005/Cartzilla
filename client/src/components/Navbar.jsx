import React, { useState } from 'react';
import { ShoppingBag, Search, Sun, Moon, Package, Database, X } from 'lucide-react';

export default function Navbar({
  searchTerm,
  setSearchTerm,
  cartCount,
  onOpenCart,
  onOpenOrders,
  onOpenSchemaInspector,
  theme,
  toggleTheme,
}) {
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchTerm(localSearch);
  };

  const handleClear = () => {
    setLocalSearch('');
    setSearchTerm('');
  };

  return (
    <>
      <div className="topbar-announcement">
        ⚡ <span>Special Launch Offer</span> Use code <strong>CARTZILLA10</strong> for 10% off all Tech & Audio orders!
      </div>
      <header className="navbar-header">
        <div className="navbar-container">
          {/* Brand Logo */}
          <a href="/" className="brand-logo" onClick={(e) => { e.preventDefault(); setSearchTerm(''); setLocalSearch(''); }}>
            <div className="logo-icon">
              <ShoppingBag size={22} />
            </div>
            <span>Cartzilla</span>
          </a>

          {/* Search Form */}
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                className="search-input"
                placeholder="Search products by title, category, tags..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              {localSearch && (
                <button type="button" className="clear-search-btn" onClick={handleClear} title="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>
          </form>

          {/* Actions Navbar */}
          <div className="navbar-actions">
            {/* Database & Schema Inspector */}
            <button className="nav-btn" onClick={onOpenSchemaInspector} title="View MongoDB Schemas & Indexes">
              <Database size={18} />
              <span className="hide-mobile">DB Schemas</span>
            </button>

            {/* Orders History */}
            <button className="nav-btn" onClick={onOpenOrders} title="View My Orders">
              <Package size={18} />
              <span className="hide-mobile">Orders</span>
            </button>

            {/* Cart Drawer Toggle */}
            <button className="nav-btn" onClick={onOpenCart} title="Open Shopping Cart">
              <ShoppingBag size={18} />
              <span>Cart</span>
              {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
            </button>

            {/* Theme Toggle */}
            <button className="theme-toggle-btn" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
