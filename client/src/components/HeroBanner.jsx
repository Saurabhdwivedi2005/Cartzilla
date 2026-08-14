import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Truck } from 'lucide-react';

export default function HeroBanner({ onExploreClick }) {
  return (
    <div className="hero-banner">
      <div className="hero-card">
        <div className="hero-content-column">
          <div className="hero-badge">
            <Sparkles size={14} /> MERN Stack Powered Platform
          </div>
          <h1 className="hero-title">Elevate Your Lifestyle with Next-Gen Tech & Audio</h1>
          <p className="hero-description">
            Discover precision-engineered wireless audio, mechanical keyboards, titanium wearables, and ergonomic workspace gear with instant search and sub-second filtering.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onExploreClick}>
              Explore Catalog <ArrowRight size={18} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginLeft: '0.5rem', color: '#c7d2fe', fontSize: '0.85rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Truck size={16} /> Free Express Shipping over $100</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><ShieldCheck size={16} /> 2-Year Warranty</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
            alt="Hero Headphones"
          />
        </div>
      </div>
    </div>
  );
}
