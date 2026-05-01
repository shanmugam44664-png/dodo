import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Success() {
  const [order, setOrder] = useState(null);
  const [confetti, setConfetti] = useState(true);

  useEffect(() => {
    const data = localStorage.getItem('luxe_last_order');
    if (data) setOrder(JSON.parse(data));
    const t = setTimeout(() => setConfetti(false), 4000);
    return () => clearTimeout(t);
  }, []);

  const orderId = order?.orderId || 'LUXE-' + Math.random().toString(36).substr(2, 8).toUpperCase();
  const placedAt = order?.placedAt ? new Date(order.placedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  const deliveryDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="success-page">
      {confetti && (
        <div className="confetti-wrap">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                background: ['#C9A84C','#4A9EE8','#7EC88A','#E87A4A','#A87AE8','#E2C575'][Math.floor(Math.random() * 6)],
                width: `${6 + Math.random() * 8}px`,
                height: `${6 + Math.random() * 8}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              }}
            />
          ))}
        </div>
      )}

      <div className="success-container animate-fadeInUp">
        <div className="success-icon-wrap">
          <div className="success-icon">
            <span className="check-mark">✓</span>
          </div>
          <div className="success-rings">
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />
          </div>
        </div>

        <span className="section-tag" style={{ marginBottom: 16 }}>Order Confirmed</span>
        <h1 className="success-title">Thank you for your order!</h1>
        <p className="success-sub">
          Your order has been received and is being prepared. You'll receive a confirmation email shortly.
        </p>

        <div className="order-details-card">
          <div className="order-detail-item">
            <span className="detail-icon">🎫</span>
            <div>
              <p className="detail-label">Order ID</p>
              <p className="detail-value">{orderId}</p>
            </div>
          </div>
          <div className="order-detail-divider" />
          <div className="order-detail-item">
            <span className="detail-icon">📅</span>
            <div>
              <p className="detail-label">Order Date</p>
              <p className="detail-value">{placedAt}</p>
            </div>
          </div>
          <div className="order-detail-divider" />
          <div className="order-detail-item">
            <span className="detail-icon">🚚</span>
            <div>
              <p className="detail-label">Est. Delivery</p>
              <p className="detail-value">{deliveryDate}</p>
            </div>
          </div>
          {order?.total && (
            <>
              <div className="order-detail-divider" />
              <div className="order-detail-item">
                <span className="detail-icon">💳</span>
                <div>
                  <p className="detail-label">Total Paid</p>
                  <p className="detail-value" style={{ color: 'var(--gold)' }}>${order.total.toFixed(2)}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {order?.address && (
          <div className="delivery-info">
            <p className="delivery-label">📍 Delivering to</p>
            <p className="delivery-addr">
              {order.address.name} · {order.address.address}, {order.address.city}, {order.address.state}
            </p>
          </div>
        )}

        {/* Timeline */}
        <div className="order-timeline">
          {[
            { label: 'Order Placed',    icon: '✅', done: true  },
            { label: 'Processing',      icon: '⚙',  done: true  },
            { label: 'Shipped',         icon: '📦', done: false },
            { label: 'Out for Delivery',icon: '🚚', done: false },
            { label: 'Delivered',       icon: '🏠', done: false },
          ].map((step, i) => (
            <div key={step.label} className={`timeline-step ${step.done ? 'timeline-done' : ''}`}>
              <div className="timeline-icon">{step.icon}</div>
              <div className="timeline-label">{step.label}</div>
              {i < 4 && <div className={`timeline-connector ${step.done ? 'connector-done' : ''}`} />}
            </div>
          ))}
        </div>

        <div className="success-actions">
          <Link to="/" className="btn btn-gold btn-lg">🏠 Back to Home</Link>
          <Link to="/shop" className="btn btn-outline btn-lg">Continue Shopping →</Link>
        </div>

        <p className="success-footer">
          Questions? Email us at{' '}
          <a href="mailto:hello@luxestore.com" style={{ color: 'var(--gold)' }}>hello@luxestore.com</a>
        </p>
      </div>

      <style>{`
        .success-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 24px;
          position: relative;
          overflow: hidden;
        }
        .success-page::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse at 50% 20%, rgba(201,168,76,0.08) 0%, transparent 60%),
            var(--bg-primary);
          z-index: 0;
        }
        .confetti-wrap { position: fixed; inset: 0; pointer-events: none; z-index: 10; overflow: hidden; }
        .confetti-piece {
          position: absolute;
          top: -20px;
          animation: confettiFall linear forwards;
        }
        @keyframes confettiFall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        .success-container {
          position: relative;
          z-index: 1;
          max-width: 680px;
          width: 100%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }
        .success-icon-wrap { position: relative; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center; }
        .success-icon {
          width: 80px; height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 40px rgba(201,168,76,0.4);
          position: relative; z-index: 1;
          animation: iconPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        @keyframes iconPop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        .check-mark { font-size: 2.2rem; color: #0A0A0C; font-weight: 700; }
        .ring {
          position: absolute;
          border-radius: 50%;
          border: 2px solid var(--gold);
          animation: ringExpand 1.5s ease infinite;
        }
        .ring-1 { width: 90px;  height: 90px;  opacity: 0.5; animation-delay: 0s; }
        .ring-2 { width: 110px; height: 110px; opacity: 0.3; animation-delay: 0.4s; }
        .ring-3 { width: 130px; height: 130px; opacity: 0.1; animation-delay: 0.8s; }
        @keyframes ringExpand {
          0%   { transform: scale(0.7); opacity: 0.6; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        .success-title { font-size: clamp(1.8rem, 4vw, 2.8rem); }
        .success-sub { color: var(--text-secondary); max-width: 480px; line-height: 1.7; }
        .order-details-card {
          background: var(--bg-card);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius);
          padding: 28px 36px;
          display: flex;
          align-items: center;
          gap: 0;
          width: 100%;
          flex-wrap: wrap;
        }
        .order-detail-item { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 140px; padding: 8px 0; }
        .detail-icon { font-size: 1.5rem; }
        .detail-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px; font-family: var(--font-mono); }
        .detail-value { font-weight: 600; font-size: 15px; font-family: var(--font-mono); color: var(--text-primary); }
        .order-detail-divider { width: 1px; height: 48px; background: var(--border); margin: 0 16px; }
        .delivery-info {
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 16px 20px;
          width: 100%;
          text-align: left;
        }
        .delivery-label { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }
        .delivery-addr { font-size: 14px; color: var(--text-secondary); }
        .order-timeline {
          display: flex;
          align-items: flex-start;
          justify-content: center;
          width: 100%;
          padding: 8px 0;
          position: relative;
        }
        .timeline-step { display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 1; position: relative; }
        .timeline-icon { font-size: 1.5rem; }
        .timeline-label { font-size: 11px; color: var(--text-muted); text-align: center; white-space: nowrap; letter-spacing: 0.04em; }
        .timeline-done .timeline-label { color: var(--text-secondary); }
        .timeline-connector {
          position: absolute;
          top: 14px;
          left: calc(50% + 16px);
          width: calc(100% - 32px);
          height: 2px;
          background: var(--border);
        }
        .connector-done { background: var(--gold); }
        .success-actions { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
        .success-footer { font-size: 13px; color: var(--text-muted); margin-top: 8px; }
        @media (max-width: 600px) {
          .order-details-card { flex-direction: column; gap: 12px; padding: 20px; }
          .order-detail-divider { display: none; }
          .timeline-label { font-size: 9px; }
        }
      `}</style>
    </div>
  );
}
