import React, { useState, useEffect } from 'react';
import { X, Database, Search, Shield, Server, RefreshCw, CheckCircle } from 'lucide-react';
import axios from 'axios';

export default function SchemaInspectorModal({ isOpen, onClose, onReseedComplete }) {
  const [schemaData, setSchemaData] = useState(null);
  const [activeTab, setActiveTab] = useState('schemas');
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      axios.get('/api/products/schema-indexes')
        .then((res) => setSchemaData(res.data))
        .catch((err) => console.error(err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const runApiTest = (endpoint, method = 'GET') => {
    setLoading(true);
    setApiResponse(null);
    const request = method === 'POST' ? axios.post(endpoint) : axios.get(endpoint);
    request
      .then((res) => {
        setApiResponse({ status: res.status, data: res.data });
        if (endpoint === '/api/products/seed') {
          if (onReseedComplete) onReseedComplete();
        }
      })
      .catch((err) => {
        setApiResponse({ status: err.response?.status || 500, data: err.response?.data || err.message });
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={20} color="var(--accent-primary)" /> MongoDB Schemas & Indexing Architecture
          </h3>
          <button onClick={onClose} className="close-drawer-btn"><X size={20} /></button>
        </div>

        {/* Tab Headers */}
        <div style={{ display: 'flex', gap: '1rem', padding: '0.8rem 1.5rem', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
          <button
            className={`btn-outline ${activeTab === 'schemas' ? 'active' : ''}`}
            style={{ borderRadius: 'var(--radius-md)', background: activeTab === 'schemas' ? 'var(--accent-primary)' : 'transparent', color: activeTab === 'schemas' ? '#fff' : 'var(--text-primary)' }}
            onClick={() => setActiveTab('schemas')}
          >
            MongoDB Schemas & Indexes
          </button>
          <button
            className={`btn-outline ${activeTab === 'tester' ? 'active' : ''}`}
            style={{ borderRadius: 'var(--radius-md)', background: activeTab === 'tester' ? 'var(--accent-primary)' : 'transparent', color: activeTab === 'tester' ? '#fff' : 'var(--text-primary)' }}
            onClick={() => setActiveTab('tester')}
          >
            REST API Live Explorer
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {activeTab === 'schemas' ? (
            <div>
              <div style={{ background: 'var(--accent-light)', color: 'var(--accent-primary)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.2rem', fontSize: '0.88rem' }}>
                💡 <strong>MongoDB Optimization Strategy:</strong> Cartzilla uses full-text indexing for instant multi-word search, plus compound indexing on <code>category + price</code> and <code>category + rating</code> for efficient data storage and query retrieval.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ fontSize: '0.92rem', marginBottom: '0.6rem', color: 'var(--text-primary)' }}>1. Product Schema & Indexes</h4>
                  <ul style={{ fontSize: '0.82rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li><code>ProductTextSearchIndex</code>: Text index on title, description, category, tags</li>
                    <li><code>category_1_price_1</code>: Compound index for category & price filtering</li>
                    <li><code>category_1_rating_-1</code>: Compound index for top-rated category sorting</li>
                    <li><code>price_1_rating_-1</code>: Compound index for price & rating sorting</li>
                  </ul>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ fontSize: '0.92rem', marginBottom: '0.6rem', color: 'var(--text-primary)' }}>2. Cart & Order Schemas</h4>
                  <ul style={{ fontSize: '0.82rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li><code>sessionId_1</code>: Unique index on session ID for active cart retrieval</li>
                    <li><code>orderNumber_1</code>: Unique index on Order Number</li>
                    <li><code>sessionId_1_createdAt_-1</code>: Compound index for recent user order queries</li>
                    <li><code>status_1_createdAt_-1</code>: Compound index for order fulfillment workflow</li>
                  </ul>
                </div>
              </div>

              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <h5 style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>Raw MongoDB Index Inspection Response:</h5>
                <pre style={{ background: 'var(--bg-main)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', overflowX: 'auto', color: 'var(--text-primary)' }}>
                  {JSON.stringify(schemaData || { message: 'Loading index metadata...' }, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.8rem' }}>Live Express REST API Tester</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.2rem' }}>
                <button className="btn-outline" onClick={() => runApiTest('/api/products')}>GET /api/products</button>
                <button className="btn-outline" onClick={() => runApiTest('/api/products/categories')}>GET /api/products/categories</button>
                <button className="btn-outline" onClick={() => runApiTest('/api/cart')}>GET /api/cart</button>
                <button className="btn-outline" onClick={() => runApiTest('/api/orders')}>GET /api/orders</button>
                <button className="btn-outline" onClick={() => runApiTest('/api/health')}>GET /api/health</button>
                <button className="btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => runApiTest('/api/products/seed', 'POST')}>
                  <RefreshCw size={14} /> Reseed Database
                </button>
              </div>

              {loading && <div style={{ textAlign: 'center', padding: '1rem' }}>Executing REST API request...</div>}

              {apiResponse && (
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 700 }}>
                    <span>HTTP Status: <strong style={{ color: 'var(--emerald-accent)' }}>{apiResponse.status} OK</strong></span>
                    <span>Response Format: JSON</span>
                  </div>
                  <pre style={{ background: 'var(--bg-main)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', maxHeight: '250px', overflowY: 'auto' }}>
                    {JSON.stringify(apiResponse.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
