import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-mark">✦</span>
              <span className="footer-logo-text">LUXE</span>
            </div>
            <p className="footer-tagline">
              Curating the finest products for a life well-lived. Quality over quantity, always.
            </p>
            <div className="footer-socials">
              {['𝕏', 'IG', 'FB', 'YT'].map(s => (
                <button key={s} className="social-btn">{s}</button>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="footer-col">
            <h4 className="footer-col-title">Shop</h4>
            <nav className="footer-nav">
              {[
                { to: '/shop?category=Electronics', label: 'Electronics' },
                { to: '/shop?category=Fashion', label: 'Fashion' },
                { to: '/shop?category=Home & Living', label: 'Home & Living' },
                { to: '/shop?category=Sports', label: 'Sports' },
                { to: '/shop?category=Books', label: 'Books' },
              ].map(item => (
                <Link key={item.to} to={item.to} className="footer-link">{item.label}</Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <nav className="footer-nav">
              {['About Us', 'Careers', 'Press', 'Partners', 'Blog'].map(item => (
                <span key={item} className="footer-link">{item}</span>
              ))}
            </nav>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4 className="footer-col-title">Support</h4>
            <nav className="footer-nav">
              {['Help Center', 'Shipping Policy', 'Returns', 'Track Order', 'Contact Us'].map(item => (
                <span key={item} className="footer-link">{item}</span>
              ))}
            </nav>
            <div className="footer-contact">
              <p className="footer-contact-line">📧 hello@luxestore.com</p>
              <p className="footer-contact-line">📞 +1 (800) LUXE-001</p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="newsletter-text">
            <h3 className="newsletter-title">Join the Inner Circle</h3>
            <p className="newsletter-sub">Get early access to drops and exclusive member-only deals.</p>
          </div>
          <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="newsletter-input" />
            <button type="submit" className="btn btn-gold">Subscribe</button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copy">© {year} LUXE Store. All rights reserved.</p>
          <div className="footer-legal">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <span key={item} className="footer-legal-link">{item}</span>
            ))}
          </div>
          <div className="footer-payments">
            {['VISA', 'MC', 'AMEX', 'GPay'].map(p => (
              <span key={p} className="payment-chip">{p}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
          padding-top: 64px;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 56px;
          border-bottom: 1px solid var(--border);
        }
        .footer-logo { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; }
        .footer-logo-mark { color: var(--gold); font-size: 18px; filter: drop-shadow(0 0 6px rgba(201,168,76,0.5)); }
        .footer-logo-text { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; letter-spacing: 0.18em; }
        .footer-tagline { color: var(--text-secondary); font-size: 14px; line-height: 1.7; max-width: 280px; margin-bottom: 20px; }
        .footer-socials { display: flex; gap: 10px; }
        .social-btn {
          width: 36px; height: 36px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all var(--transition);
        }
        .social-btn:hover { border-color: var(--gold); color: var(--gold); }
        .footer-col-title {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
          font-weight: 700;
        }
        .footer-nav { display: flex; flex-direction: column; gap: 10px; }
        .footer-link {
          font-size: 14px;
          color: var(--text-secondary);
          transition: color var(--transition);
          cursor: pointer;
          text-decoration: none;
        }
        .footer-link:hover { color: var(--text-primary); }
        .footer-contact { margin-top: 20px; display: flex; flex-direction: column; gap: 6px; }
        .footer-contact-line { font-size: 13px; color: var(--text-muted); }

        .footer-newsletter {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          padding: 40px 0;
          border-bottom: 1px solid var(--border);
        }
        .newsletter-title { font-size: 1.4rem; margin-bottom: 6px; }
        .newsletter-sub { color: var(--text-secondary); font-size: 14px; }
        .newsletter-form { display: flex; gap: 10px; flex-shrink: 0; }
        .newsletter-input {
          width: 280px;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 12px 16px;
          color: var(--text-primary);
          font-size: 14px;
          outline: none;
          transition: border-color var(--transition);
          font-family: var(--font-body);
        }
        .newsletter-input:focus { border-color: var(--gold); }
        .newsletter-input::placeholder { color: var(--text-muted); }

        .footer-bottom {
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 24px 0;
          flex-wrap: wrap;
        }
        .footer-copy { font-size: 13px; color: var(--text-muted); }
        .footer-legal { display: flex; gap: 20px; flex: 1; }
        .footer-legal-link { font-size: 12px; color: var(--text-muted); cursor: pointer; transition: color var(--transition); }
        .footer-legal-link:hover { color: var(--text-secondary); }
        .footer-payments { display: flex; gap: 8px; }
        .payment-chip {
          padding: 4px 10px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          color: var(--text-muted);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }

        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; gap: 24px; }
          .footer-newsletter { flex-direction: column; align-items: flex-start; gap: 20px; }
          .newsletter-form { flex-direction: column; width: 100%; }
          .newsletter-input { width: 100%; }
          .footer-bottom { flex-direction: column; align-items: flex-start; gap: 16px; }
          .footer-legal { flex-wrap: wrap; gap: 12px; }
        }
      `}</style>
    </footer>
  );
}
