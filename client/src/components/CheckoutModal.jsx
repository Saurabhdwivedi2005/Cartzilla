import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cart, onSubmitOrder, isLoading }) {
  const [step, setStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    phone: '+1 (555) 234-5678',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    state: 'CA',
    postalCode: '94107',
    country: 'United States',
  });

  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      onSubmitOrder({ shippingAddress: shippingInfo, paymentMethod });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={20} /> Checkout Workflow
          </h3>
          <button onClick={onClose} className="close-drawer-btn"><X size={20} /></button>
        </div>

        {/* Multi-Step Wizard Indicator */}
        <div className="checkout-steps-bar">
          <div className={`step-item ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span> Shipping Details
          </div>
          <div className={`step-item ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span> Payment Method
          </div>
          <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span> Order Review
          </div>
        </div>

        <form onSubmit={handleFormSubmit} style={{ padding: '1.5rem' }}>
          {step === 1 && (
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Shipping Address & Contact Information</h4>
              <div className="checkout-form-grid">
                <div className="form-field">
                  <label className="form-label">Full Name</label>
                  <input type="text" name="fullName" className="form-input" value={shippingInfo.fullName} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="email" className="form-input" value={shippingInfo.email} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" name="phone" className="form-input" value={shippingInfo.phone} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Street Address</label>
                  <input type="text" name="address" className="form-input" value={shippingInfo.address} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">City</label>
                  <input type="text" name="city" className="form-input" value={shippingInfo.city} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">State / Province</label>
                  <input type="text" name="state" className="form-input" value={shippingInfo.state} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">ZIP / Postal Code</label>
                  <input type="text" name="postalCode" className="form-input" value={shippingInfo.postalCode} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Country</label>
                  <input type="text" name="country" className="form-input" value={shippingInfo.country} onChange={handleInputChange} required />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Select Payment Method</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[
                  { id: 'Credit Card', title: 'Credit / Debit Card (Visa, Mastercard, Amex)', desc: 'Encrypted SSL 256-bit payment gateway' },
                  { id: 'PayPal', title: 'PayPal Instant Checkout', desc: 'Fast, secure online payment' },
                  { id: 'Apple Pay', title: 'Apple Pay / Digital Wallet', desc: 'One-tap biometric checkout' },
                ].map((method) => (
                  <label
                    key={method.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === method.id ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                      background: paymentMethod === method.id ? 'var(--accent-light)' : 'var(--bg-secondary)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{method.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{method.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4 style={{ marginBottom: '1rem' }}>Review & Place Your Order</h4>
              <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.88rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>Shipping To:</div>
                <div>{shippingInfo.fullName} ({shippingInfo.email})</div>
                <div>{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state} {shippingInfo.postalCode}</div>
                <div style={{ marginTop: '0.6rem', fontWeight: 700 }}>Payment Method: <span style={{ color: 'var(--accent-primary)' }}>{paymentMethod}</span></div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h5 style={{ fontSize: '0.88rem', marginBottom: '0.5rem' }}>Ordered Items ({cart?.items?.length})</h5>
                {cart?.items?.map((item) => (
                  <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                    <span>{item.quantity}x {item.title}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.8rem', fontSize: '0.9rem' }}>
                <div className="summary-row"><span>Subtotal:</span><span>${cart?.subtotal?.toFixed(2)}</span></div>
                <div className="summary-row"><span>Tax (8%):</span><span>${cart?.taxFee?.toFixed(2)}</span></div>
                <div className="summary-row"><span>Shipping:</span><span>${cart?.shippingFee?.toFixed(2)}</span></div>
                <div className="summary-row total"><span>Total Amount Due:</span><span>${cart?.totalPrice?.toFixed(2)}</span></div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            {step > 1 ? (
              <button type="button" className="btn-outline" onClick={() => setStep(step - 1)}>
                <ArrowLeft size={16} /> Back
              </button>
            ) : (
              <div />
            )}

            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Processing Order...' : step === 3 ? 'Place Order & Pay' : 'Continue'}
              {step < 3 && <ArrowRight size={16} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
