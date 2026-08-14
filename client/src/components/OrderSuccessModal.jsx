import React from 'react';
import { CheckCircle, Truck, Package, Clock, Printer, X } from 'lucide-react';

export default function OrderSuccessModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '650px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ textAlign: 'center', padding: '2rem 1.5rem 1.5rem', background: 'linear-gradient(180deg, var(--accent-light) 0%, var(--bg-card) 100%)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--emerald-accent)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)' }}>
            <CheckCircle size={36} />
          </div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>Order Confirmed!</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Thank you for your purchase. We've received your order and sent a receipt to <strong>{order.shippingAddress?.email}</strong>.
          </p>
          <div style={{ display: 'inline-block', background: 'var(--bg-secondary)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.9rem', marginTop: '0.8rem', border: '1px solid var(--border-light)' }}>
            Order ID: {order.orderNumber}
          </div>
        </div>

        {/* Tracking Timeline */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ background: 'var(--bg-secondary)', padding: '1.2rem', borderRadius: 'var(--radius-md)', marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Truck size={16} color="var(--accent-primary)" /> Tracking Number: {order.trackingNumber}
              </span>
              <span style={{ background: 'var(--accent-light)', color: 'var(--accent-primary)', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
                {order.status}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
              <span>Order Placed</span>
              <span>Processing</span>
              <span>Shipped</span>
              <span>Delivered ({order.estimatedDelivery})</span>
            </div>
          </div>

          {/* Purchased Items List */}
          <div style={{ marginBottom: '1.2rem' }}>
            <h4 style={{ fontSize: '0.92rem', marginBottom: '0.6rem' }}>Purchased Items</h4>
            {order.orderItems?.map((item) => (
              <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.6rem' }}>
                <img src={item.image} alt={item.title} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                <div style={{ flex: 1, fontSize: '0.88rem' }}>
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Qty: {item.quantity} × ${item.price.toFixed(2)}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>${(item.quantity * item.price).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.8rem', fontSize: '0.9rem' }}>
            <div className="summary-row total">
              <span>Total Paid:</span>
              <span>${order.totalPrice?.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button className="btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => window.print()}>
              <Printer size={16} /> Print Receipt
            </button>
            <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
