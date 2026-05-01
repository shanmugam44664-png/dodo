import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartSavings, cartCount } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div>
        <div className="page-hero">
          <div className="container">
            <p className="page-breadcrumb">Home / <span>Cart</span></p>
            <h1 style={{ fontSize: '2.4rem' }}>Your Cart</h1>
          </div>
        </div>
        <div className="container">
          <div className="empty-state" style={{ padding: '100px 24px' }}>
            <div className="empty-icon">🛒</div>
            <h3 className="empty-title">Your cart is empty</h3>
            <p className="empty-sub">Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="btn btn-gold btn-lg" style={{ marginTop: 24, display: 'inline-flex' }}>
              Start Shopping →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = cartTotal >= 75 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <p className="page-breadcrumb">Home / <span>Cart</span></p>
          <h1 style={{ fontSize: '2.4rem' }}>Your Cart</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{cartCount} item{cartCount !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container cart-layout">
        {/* Items */}
        <div className="cart-items">
          <div className="cart-items-header">
            <span>Product</span>
            <span style={{ textAlign: 'center' }}>Qty</span>
            <span style={{ textAlign: 'right' }}>Subtotal</span>
          </div>

          {cart.map(item => (
            <div key={item.id} className="cart-item animate-fadeInUp">
              <div className="cart-item-main">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=200&q=60'; }}
                  />
                </Link>
                <div className="cart-item-info">
                  <p className="cart-item-category">{item.category}</p>
                  <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <div className="cart-item-prices">
                    <span className="price-current">${item.price.toFixed(2)}</span>
                    {item.originalPrice > item.price && (
                      <span className="price-original">${item.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕ Remove
                  </button>
                </div>
              </div>

              <div className="cart-qty-cell">
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <div className="cart-subtotal">
                <span className="price-current">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}

          <div className="cart-continue">
            <Link to="/shop" className="btn btn-ghost">← Continue Shopping</Link>
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <div className="summary-card">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-lines">
              <div className="summary-line">
                <span>Subtotal ({cartCount} items)</span>
                <span className="summary-val">${cartTotal.toFixed(2)}</span>
              </div>
              {cartSavings > 0 && (
                <div className="summary-line summary-savings">
                  <span>You Save</span>
                  <span>−${cartSavings.toFixed(2)}</span>
                </div>
              )}
              <div className="summary-line">
                <span>Shipping</span>
                <span className="summary-val">{shipping === 0 ? <span style={{ color: 'var(--success)' }}>FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-line">
                <span>Tax (8%)</span>
                <span className="summary-val">${tax.toFixed(2)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <div className="free-shipping-note">
                <span>🚚</span>
                <span>Add <strong>${(75 - cartTotal).toFixed(2)}</strong> more for free shipping!</span>
              </div>
            )}

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total</span>
              <span className="summary-total-val">${total.toFixed(2)}</span>
            </div>

            <button
              className="btn btn-gold btn-lg btn-full"
              onClick={() => navigate('/checkout')}
              style={{ marginTop: 20 }}
            >
              Proceed to Checkout →
            </button>

            <div className="summary-security">
              <span>🔒</span>
              <span>Secure checkout — 256-bit SSL encryption</span>
            </div>

            <div className="summary-payments">
              {['VISA', 'MC', 'AMEX', 'GPay', 'PayPal'].map(p => (
                <span key={p} className="payment-chip">{p}</span>
              ))}
            </div>
          </div>

          {/* Promo Code */}
          <div className="promo-code-card">
            <p className="promo-label">Promo Code</p>
            <div className="promo-input-wrap">
              <input type="text" placeholder="Enter code" className="form-input" style={{ flex: 1 }} />
              <button className="btn btn-outline">Apply</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 40px;
          padding-top: 40px;
          padding-bottom: 80px;
          align-items: start;
        }
        .cart-items-header {
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 16px;
          padding: 0 0 12px;
          border-bottom: 1px solid var(--border);
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .cart-item {
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 16px;
          align-items: center;
          padding: 24px 0;
          border-bottom: 1px solid var(--border);
        }
        .cart-item-main { display: flex; gap: 18px; align-items: flex-start; }
        .cart-item-img {
          width: 96px; height: 96px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          flex-shrink: 0;
          transition: transform var(--transition);
        }
        .cart-item-img:hover { transform: scale(1.04); }
        .cart-item-info { display: flex; flex-direction: column; gap: 6px; flex: 1; }
        .cart-item-category {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          font-family: var(--font-mono);
        }
        .cart-item-name {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--text-primary);
          text-decoration: none;
          line-height: 1.3;
          transition: color var(--transition);
        }
        .cart-item-name:hover { color: var(--gold); }
        .cart-item-prices { display: flex; align-items: center; gap: 10px; }
        .cart-remove-btn {
          font-size: 12px;
          color: var(--text-muted);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color var(--transition);
          text-align: left;
          font-family: var(--font-body);
        }
        .cart-remove-btn:hover { color: var(--error); }
        .cart-qty-cell { display: flex; justify-content: center; }
        .cart-subtotal { text-align: right; font-family: var(--font-mono); }
        .cart-continue { padding-top: 20px; }

        .summary-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 28px;
        }
        .summary-title {
          font-size: 1.2rem;
          margin-bottom: 24px;
          font-family: var(--font-display);
        }
        .summary-lines { display: flex; flex-direction: column; gap: 14px; }
        .summary-line { display: flex; justify-content: space-between; font-size: 14px; color: var(--text-secondary); }
        .summary-savings { color: var(--success); }
        .summary-val { color: var(--text-primary); font-weight: 500; }
        .free-shipping-note {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-top: 14px;
          padding: 10px 14px;
          background: rgba(76,175,125,0.08);
          border: 1px solid rgba(76,175,125,0.2);
          border-radius: var(--radius-sm);
          font-size: 13px;
          color: var(--success);
        }
        .summary-divider { height: 1px; background: var(--border); margin: 20px 0; }
        .summary-total { display: flex; justify-content: space-between; align-items: center; }
        .summary-total span:first-child { font-size: 15px; font-weight: 600; }
        .summary-total-val { font-family: var(--font-mono); font-size: 1.5rem; color: var(--gold); font-weight: 700; }
        .summary-security { display: flex; gap: 6px; align-items: center; font-size: 12px; color: var(--text-muted); margin-top: 16px; justify-content: center; }
        .summary-payments { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-top: 12px; }
        .promo-code-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 20px;
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .promo-label { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); font-weight: 500; }
        .promo-input-wrap { display: flex; gap: 10px; }

        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr; }
          .cart-summary { position: sticky; bottom: 16px; }
        }
        @media (max-width: 600px) {
          .cart-item { grid-template-columns: 1fr; }
          .cart-qty-cell, .cart-subtotal { justify-content: flex-start; text-align: left; }
          .cart-items-header { display: none; }
        }
      `}</style>
    </div>
  );
}
