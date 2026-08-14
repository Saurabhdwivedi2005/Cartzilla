import React, { useEffect, useState } from 'react';
import { X, Package, Clock, Truck, ChevronRight } from 'lucide-react';
import axios from 'axios';

export default function OrderHistoryModal({ isOpen, onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      axios.get('/api/orders')
        .then((res) => {
          if (res.data.success) {
            setOrders(res.data.orders);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={20} /> Order History ({orders.length})
          </h3>
          <button onClick={onClose} className="close-drawer-btn"><X size={20} /></button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <Package size={48} style={{ opacity: 0.3, marginBottom: '0.8rem' }} />
              <h4>No orders found</h4>
              <p style={{ fontSize: '0.88rem', marginTop: '0.3rem' }}>When you complete a purchase, your orders will appear here.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map((ord) => (
                <div key={ord._id} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', marginRight: '0.6rem' }}>{ord.orderNumber}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Placed on {new Date(ord.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span style={{
                      background: ord.status === 'Delivered' ? 'var(--emerald-light)' : 'var(--accent-light)',
                      color: ord.status === 'Delivered' ? 'var(--emerald-accent)' : 'var(--accent-primary)',
                      fontSize: 0.75 + 'rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.7rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {ord.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
                    Tracking: <strong>{ord.trackingNumber || 'N/A'}</strong> • Est. Delivery: {ord.estimatedDelivery || '3 Business Days'}
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', marginBottom: '0.8rem' }}>
                    {ord.orderItems?.map((item) => (
                      <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem' }}>
                        <img src={item.image} alt={item.title} style={{ width: '28px', height: '28px', borderRadius: '4px', objectFit: 'cover' }} />
                        <span>{item.quantity}x {item.title}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.6rem', borderTop: '1px dashed var(--border-light)', fontSize: '0.9rem', fontWeight: 700 }}>
                    <span>Total Amount:</span>
                    <span>${ord.totalPrice?.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
