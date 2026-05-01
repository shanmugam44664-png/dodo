import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const STEPS = ['Address', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});

  const [address, setAddress] = useState({
    name: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'United States',
  });
  const [payment, setPayment] = useState({ method: 'card', cardNumber: '', expiry: '', cvv: '', cardName: '' });

  const shipping = cartTotal >= 75 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '120px 24px' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
        <h2>Your cart is empty</h2>
        <Link to="/shop" className="btn btn-gold" style={{ marginTop: 24, display: 'inline-flex' }}>Back to Shop</Link>
      </div>
    );
  }

  const validateAddress = () => {
    const e = {};
    if (!address.name.trim())    e.name    = 'Full name is required';
    if (!address.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email required';
    if (!address.phone.trim())   e.phone   = 'Phone is required';
    if (!address.address.trim()) e.address = 'Address is required';
    if (!address.city.trim())    e.city    = 'City is required';
    if (!address.zip.trim())     e.zip     = 'ZIP code is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    if (payment.method !== 'card') return true;
    const e = {};
    if (payment.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a valid 16-digit card number';
    if (!payment.expiry.match(/^\d{2}\/\d{2}$/))           e.expiry     = 'Format: MM/YY';
    if (payment.cvv.length < 3)                             e.cvv        = 'CVV must be 3 digits';
    if (!payment.cardName.trim())                           e.cardName   = 'Cardholder name required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateAddress()) return;
    if (step === 1 && !validatePayment()) return;
    setErrors({});
    setStep(s => s + 1);
  };

  const handlePlaceOrder = () => {
    const orderId = 'LUXE-' + Date.now().toString(36).toUpperCase();
    const order = { orderId, address, payment: { method: payment.method }, items: cart, total, placedAt: new Date().toISOString() };
    const orders = JSON.parse(localStorage.getItem('luxe_orders') || '[]');
    localStorage.setItem('luxe_orders', JSON.stringify([...orders, order]));
    localStorage.setItem('luxe_last_order', JSON.stringify(order));
    clearCart();
    navigate('/success');
  };

  const Field = ({ name, label, value, onChange, placeholder, type = 'text', half }) => (
    <div className={`form-group ${half ? 'form-half' : ''}`}>
      <label className="form-label">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`form-input ${errors[name] ? 'input-error' : ''}`}
      />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <p className="page-breadcrumb">Home / Cart / <span>Checkout</span></p>
          <h1 style={{ fontSize: '2.4rem' }}>Checkout</h1>
        </div>
      </div>

      <div className="container checkout-layout">
        {/* Left: Form */}
        <div className="checkout-form">
          {/* Steps */}
          <div className="steps-bar">
            {STEPS.map((s, i) => (
              <div key={s} className={`step-item ${i <= step ? 'step-active' : ''} ${i < step ? 'step-done' : ''}`}>
                <div className="step-circle">{i < step ? '✓' : i + 1}</div>
                <span className="step-label">{s}</span>
                {i < STEPS.length - 1 && <div className="step-line" />}
              </div>
            ))}
          </div>

          {/* Step 0: Address */}
          {step === 0 && (
            <div className="form-card animate-fadeInUp">
              <h2 className="form-section-title">Shipping Address</h2>
              <div className="form-grid">
                <Field name="name" label="Full Name" value={address.name} onChange={v => setAddress(a => ({...a, name: v}))} placeholder="John Doe" />
                <Field name="email" label="Email" type="email" value={address.email} onChange={v => setAddress(a => ({...a, email: v}))} placeholder="john@example.com" />
                <Field name="phone" label="Phone Number" type="tel" value={address.phone} onChange={v => setAddress(a => ({...a, phone: v}))} placeholder="+1 (555) 000-0000" />
                <Field name="address" label="Street Address" value={address.address} onChange={v => setAddress(a => ({...a, address: v}))} placeholder="123 Main Street, Apt 4B" />
                <Field name="city" label="City" value={address.city} onChange={v => setAddress(a => ({...a, city: v}))} placeholder="New York" half />
                <Field name="state" label="State" value={address.state} onChange={v => setAddress(a => ({...a, state: v}))} placeholder="NY" half />
                <Field name="zip" label="ZIP Code" value={address.zip} onChange={v => setAddress(a => ({...a, zip: v}))} placeholder="10001" half />
                <div className="form-group form-half">
                  <label className="form-label">Country</label>
                  <select className="form-input" value={address.country} onChange={e => setAddress(a => ({...a, country: e.target.value}))}>
                    {['United States','United Kingdom','Canada','Australia','India','Germany','France'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="form-card animate-fadeInUp">
              <h2 className="form-section-title">Payment Method</h2>
              <div className="payment-methods">
                {[
                  { id: 'card',   label: 'Credit / Debit Card', icon: '💳' },
                  { id: 'paypal', label: 'PayPal',              icon: '🅿' },
                  { id: 'gpay',   label: 'Google Pay',          icon: '⬡' },
                  { id: 'cod',    label: 'Cash on Delivery',    icon: '💵' },
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => setPayment(p => ({...p, method: m.id}))}
                    className={`payment-method-btn ${payment.method === m.id ? 'method-active' : ''}`}
                  >
                    <span className="method-icon">{m.icon}</span>
                    <span>{m.label}</span>
                    {payment.method === m.id && <span className="method-check">✓</span>}
                  </button>
                ))}
              </div>

              {payment.method === 'card' && (
                <div className="form-grid" style={{ marginTop: 24 }}>
                  <div className="form-group">
                    <label className="form-label">Card Number</label>
                    <input
                      className={`form-input ${errors.cardNumber ? 'input-error' : ''}`}
                      placeholder="1234 5678 9012 3456"
                      value={payment.cardNumber}
                      maxLength={19}
                      onChange={e => {
                        const v = e.target.value.replace(/\D/g,'').substring(0,16);
                        const fmt = v.match(/.{1,4}/g)?.join(' ') || v;
                        setPayment(p => ({...p, cardNumber: fmt}));
                      }}
                    />
                    {errors.cardNumber && <span className="field-error">{errors.cardNumber}</span>}
                  </div>
                  <Field name="cardName" label="Cardholder Name" value={payment.cardName} onChange={v => setPayment(p => ({...p, cardName: v}))} placeholder="JOHN DOE" />
                  <Field name="expiry" label="Expiry" value={payment.expiry} onChange={v => {
                    const clean = v.replace(/\D/g,'').substring(0,4);
                    setPayment(p => ({...p, expiry: clean.length > 2 ? clean.slice(0,2)+'/'+clean.slice(2) : clean}));
                  }} placeholder="MM/YY" half />
                  <Field name="cvv" label="CVV" value={payment.cvv} onChange={v => setPayment(p => ({...p, cvv: v.replace(/\D/g,'').substring(0,3)}))} placeholder="123" half />
                </div>
              )}

              {payment.method !== 'card' && (
                <div className="alt-payment-note">
                  <span style={{ fontSize: 40 }}>{ { paypal:'🅿', gpay:'⬡', cod:'💵' }[payment.method] }</span>
                  <p>You'll be redirected to complete payment after placing your order.</p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="form-card animate-fadeInUp">
              <h2 className="form-section-title">Review Order</h2>
              <div className="review-section">
                <h4 className="review-sub-title">📍 Delivery Address</h4>
                <div className="review-block">
                  <p style={{ fontWeight: 600 }}>{address.name}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{address.address}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{address.city}, {address.state} {address.zip}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{address.country}</p>
                  <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>{address.email} · {address.phone}</p>
                </div>
                <h4 className="review-sub-title">💳 Payment</h4>
                <div className="review-block">
                  <p>{payment.method === 'card' ? `Card ending ****${payment.cardNumber.slice(-4)}` : payment.method.toUpperCase()}</p>
                </div>
                <h4 className="review-sub-title">🛍 Items ({cart.length})</h4>
                <div className="review-items">
                  {cart.map(item => (
                    <div key={item.id} className="review-item">
                      <img src={item.image} alt={item.name} className="review-item-img" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100&q=60'; }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</p>
                        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                      </div>
                      <span className="price-current" style={{ fontSize: 14 }}>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="checkout-nav">
            {step > 0 && (
              <button className="btn btn-outline btn-lg" onClick={() => setStep(s => s - 1)}>← Back</button>
            )}
            <div style={{ flex: 1 }} />
            {step < 2 ? (
              <button className="btn btn-gold btn-lg" onClick={handleNext}>Continue →</button>
            ) : (
              <button className="btn btn-gold btn-lg" onClick={handlePlaceOrder}>
                🎉 Place Order — ${total.toFixed(2)}
              </button>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="checkout-summary">
          <div className="summary-card">
            <h3 className="summary-title">Order Summary</h3>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.id} className="checkout-item">
                  <div className="checkout-item-img-wrap">
                    <img src={item.image} alt={item.name} className="checkout-item-img" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100&q=60'; }} />
                    <span className="checkout-qty-badge">{item.quantity}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="checkout-item-name">{item.name}</p>
                    <p className="checkout-item-price">${item.price.toFixed(2)} each</p>
                  </div>
                  <span className="price-current" style={{ fontSize: 14 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-lines">
              <div className="summary-line"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--success)' }}>FREE</span> : `$${shipping.toFixed(2)}`}</span></div>
              <div className="summary-line"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            </div>
            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span className="summary-total-val">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .checkout-layout { display: grid; grid-template-columns: 1fr 380px; gap: 40px; padding: 40px 0 80px; align-items: start; }
        .steps-bar { display: flex; align-items: center; margin-bottom: 32px; }
        .step-item { display: flex; align-items: center; flex: 1; }
        .step-circle {
          width: 36px; height: 36px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 700;
          border: 2px solid var(--border);
          color: var(--text-muted);
          background: var(--bg-card);
          flex-shrink: 0;
          transition: all var(--transition);
          font-family: var(--font-mono);
        }
        .step-active .step-circle { border-color: var(--gold); color: var(--gold); background: var(--gold-muted); }
        .step-done .step-circle { border-color: var(--success); color: var(--success); background: rgba(76,175,125,0.1); }
        .step-label { font-size: 13px; margin-left: 10px; color: var(--text-muted); white-space: nowrap; }
        .step-active .step-label, .step-done .step-label { color: var(--text-primary); }
        .step-line { flex: 1; height: 2px; background: var(--border); margin: 0 12px; }
        .step-done .step-line { background: var(--success); }

        .form-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 32px; }
        .form-section-title { font-size: 1.3rem; margin-bottom: 24px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-half:not(:last-child):nth-child(odd) { grid-column: 1; }
        .form-half { grid-column: span 1; }
        .form-group:not(.form-half) { grid-column: span 2; }
        .input-error { border-color: var(--error) !important; }
        .field-error { font-size: 12px; color: var(--error); }

        .payment-methods { display: flex; flex-direction: column; gap: 10px; }
        .payment-method-btn {
          display: flex; align-items: center; gap: 14px;
          padding: 16px 20px;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          cursor: pointer; transition: all var(--transition);
          font-size: 15px; color: var(--text-secondary);
          text-align: left; font-family: var(--font-body);
        }
        .payment-method-btn:hover { border-color: var(--border-gold); color: var(--text-primary); }
        .method-active { border-color: var(--gold) !important; color: var(--text-primary) !important; background: var(--gold-muted) !important; }
        .method-icon { font-size: 1.4rem; }
        .method-check { margin-left: auto; color: var(--gold); font-size: 18px; }
        .alt-payment-note { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 32px; text-align: center; color: var(--text-secondary); margin-top: 20px; }

        .review-section { display: flex; flex-direction: column; gap: 16px; }
        .review-sub-title { font-size: 14px; font-weight: 600; color: var(--gold); letter-spacing: 0.04em; }
        .review-block { background: var(--bg-secondary); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 16px; font-size: 14px; }
        .review-items { display: flex; flex-direction: column; gap: 12px; }
        .review-item { display: flex; align-items: center; gap: 12px; background: var(--bg-secondary); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 12px; }
        .review-item-img { width: 56px; height: 56px; object-fit: cover; border-radius: 6px; }

        .checkout-nav { display: flex; align-items: center; gap: 12px; margin-top: 24px; }

        .checkout-items { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
        .checkout-item { display: flex; align-items: center; gap: 12px; }
        .checkout-item-img-wrap { position: relative; flex-shrink: 0; }
        .checkout-item-img { width: 56px; height: 56px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border); }
        .checkout-qty-badge { position: absolute; top: -6px; right: -6px; background: var(--gold); color: #000; font-size: 10px; font-weight: 700; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .checkout-item-name { font-size: 13px; font-weight: 500; line-height: 1.3; }
        .checkout-item-price { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

        @media (max-width: 900px) { .checkout-layout { grid-template-columns: 1fr; } }
        @media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; } .form-group:not(.form-half) { grid-column: span 1; } .form-half { grid-column: span 1; } }
      `}</style>
    </div>
  );
}
