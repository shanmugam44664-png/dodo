import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import products from '../data/products.json';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { name: 'Electronics', emoji: '⚡', desc: 'Cutting-edge gadgets', color: '#4A9EE8' },
  { name: 'Fashion',     emoji: '✦',  desc: 'Timeless style',     color: '#C9A84C' },
  { name: 'Home & Living', emoji: '🏠', desc: 'Your sanctuary',   color: '#7EC88A' },
  { name: 'Sports',      emoji: '🏆', desc: 'Peak performance',   color: '#E87A4A' },
  { name: 'Books',       emoji: '📖', desc: 'Expand your mind',   color: '#A87AE8' },
];

const SLIDES = [
  {
    tag: 'New Season',
    title: 'Crafted for\nthose who know',
    sub: 'Discover our curated selection of premium products — where quality meets desire.',
    cta: 'Shop Now',
    link: '/shop',
    bg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80',
  },
  {
    tag: 'Electronics',
    title: 'Technology\nrefined',
    sub: 'The latest in audio, computing and connected living — chosen with rigour.',
    cta: 'Explore Electronics',
    link: '/shop?category=Electronics',
    bg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
  },
  {
    tag: 'Best Sellers',
    title: 'Loved by\nthousands',
    sub: 'Our most-coveted pieces, chosen by a community of discerning buyers.',
    cta: 'See Best Sellers',
    link: '/shop',
    bg: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1600&q=80',
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="hero">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${slide.bg})` }}
        key={current}
      />
      <div className="hero-overlay" />
      <div className="container hero-content" key={current + '-content'}>
        <div className="hero-inner">
          <span className="section-tag hero-tag">{slide.tag}</span>
          <h1 className="hero-title">
            {slide.title.split('\n').map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
          </h1>
          <p className="hero-sub">{slide.sub}</p>
          <div className="hero-actions">
            <button className="btn btn-gold btn-lg" onClick={() => navigate(slide.link)}>
              {slide.cta}
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => navigate('/shop')}>
              View All
            </button>
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'hero-dot-active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      {/* Arrows */}
      <button className="hero-arrow hero-arrow-left" onClick={() => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length)}>‹</button>
      <button className="hero-arrow hero-arrow-right" onClick={() => setCurrent(c => (c + 1) % SLIDES.length)}>›</button>

      <style>{`
        .hero {
          position: relative;
          height: 88vh;
          min-height: 560px;
          max-height: 820px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          animation: heroZoom 8s ease both;
        }
        @keyframes heroZoom {
          from { transform: scale(1.05); }
          to   { transform: scale(1); }
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, rgba(10,10,12,0.88) 0%, rgba(10,10,12,0.55) 55%, rgba(10,10,12,0.2) 100%);
        }
        .hero-content {
          position: relative;
          z-index: 1;
          padding-top: 40px;
        }
        .hero-inner {
          max-width: 600px;
          animation: fadeInUp 0.7s ease both;
        }
        .hero-tag { margin-bottom: 20px; }
        .hero-title {
          font-size: clamp(2.8rem, 6vw, 4.8rem);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.03em;
          margin-bottom: 20px;
          color: var(--text-primary);
        }
        .hero-sub {
          font-size: 1.05rem;
          color: var(--text-secondary);
          margin-bottom: 36px;
          max-width: 440px;
          line-height: 1.7;
        }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-dots {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 2;
        }
        .hero-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          border: none;
          cursor: pointer;
          transition: all 0.3s;
        }
        .hero-dot-active { background: var(--gold); width: 24px; border-radius: 4px; }
        .hero-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 2.5rem;
          color: rgba(255,255,255,0.5);
          background: rgba(0,0,0,0.3);
          border: none;
          cursor: pointer;
          width: 48px; height: 48px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          z-index: 2;
          transition: all var(--transition);
          backdrop-filter: blur(8px);
          line-height: 1;
        }
        .hero-arrow:hover { background: rgba(201,168,76,0.3); color: var(--gold); }
        .hero-arrow-left  { left: 24px; }
        .hero-arrow-right { right: 24px; }
        @media (max-width: 768px) {
          .hero { height: 70vh; }
          .hero-arrow { display: none; }
        }
      `}</style>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '500+', label: 'Premium Products' },
    { value: '4.9★', label: 'Average Rating' },
    { value: '24h',  label: 'Express Shipping' },
  ];
  return (
    <div className="stats-bar">
      <div className="container stats-inner">
        {stats.map((s, i) => (
          <div key={i} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
      <style>{`
        .stats-bar {
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
          padding: 24px 0;
        }
        .stats-inner {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px;
        }
        .stat-value {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--gold);
        }
        .stat-label {
          font-size: 12px;
          color: var(--text-muted);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        @media (max-width: 480px) {
          .stats-inner { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  const featured = products.filter(p => p.badge === 'Best Seller' || p.badge === 'Top Rated').slice(0, 8);
  const newArrivals = products.filter(p => p.badge === 'New' || p.badge === 'Sale').slice(0, 4);

  return (
    <div className="home">
      <HeroSlider />
      <StatsBar />

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Browse By Category</span>
            <h2 className="section-title">Shop by Interest</h2>
            <p className="section-sub">From daily essentials to luxury indulgences — find exactly what you're looking for.</p>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((cat, i) => (
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                key={cat.name}
                className="cat-card"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="cat-emoji" style={{ color: cat.color }}>{cat.emoji}</div>
                <h3 className="cat-name">{cat.name}</h3>
                <p className="cat-desc">{cat.desc}</p>
                <span className="cat-arrow" style={{ color: cat.color }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Handpicked for You</span>
            <h2 className="section-title">Best Sellers</h2>
            <p className="section-sub">Our most-loved products, chosen by thousands of satisfied customers.</p>
          </div>
          <div className="products-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.07}s` }} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/shop" className="btn btn-outline btn-lg">View All Products →</Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container promo-inner">
          <div className="promo-text">
            <span className="section-tag">Limited Time</span>
            <h2 className="promo-title">Up to 40% off<br/>selected items</h2>
            <p className="promo-sub">End of season clearance. Prices won't be this low again.</p>
            <Link to="/shop?sort=sale" className="btn btn-gold btn-lg" style={{ marginTop: 24, display: 'inline-flex' }}>
              Shop the Sale
            </Link>
          </div>
          <div className="promo-visual">
            <div className="promo-circle">
              <span className="promo-pct">40%</span>
              <span className="promo-off">OFF</span>
            </div>
          </div>
        </div>
        <style>{`
          .promo-banner {
            background: linear-gradient(135deg, #111115 0%, #1a1a20 50%, #111115 100%);
            border-top: 1px solid var(--border-gold);
            border-bottom: 1px solid var(--border-gold);
            padding: 80px 0;
            overflow: hidden;
            position: relative;
          }
          .promo-banner::before {
            content: '';
            position: absolute;
            width: 600px; height: 600px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
            right: -100px; top: -200px;
            pointer-events: none;
          }
          .promo-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 48px;
          }
          .promo-title { font-size: clamp(2rem, 4vw, 3.2rem); margin: 16px 0 8px; }
          .promo-sub { color: var(--text-secondary); max-width: 440px; }
          .promo-visual { flex-shrink: 0; }
          .promo-circle {
            width: 200px; height: 200px;
            border-radius: 50%;
            border: 3px solid var(--gold);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: rgba(201,168,76,0.08);
            box-shadow: 0 0 60px rgba(201,168,76,0.2), inset 0 0 40px rgba(201,168,76,0.05);
          }
          .promo-pct {
            font-family: var(--font-display);
            font-size: 3.5rem;
            font-weight: 700;
            color: var(--gold);
            line-height: 1;
          }
          .promo-off {
            font-family: var(--font-mono);
            font-size: 1.1rem;
            letter-spacing: 0.2em;
            color: var(--gold-light);
          }
          @media (max-width: 768px) {
            .promo-inner { flex-direction: column; text-align: center; }
            .promo-sub { margin: 0 auto; }
          }
        `}</style>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Just Arrived</span>
            <h2 className="section-title">New & Notable</h2>
          </div>
          <div className="products-grid">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="trust-grid">
            {[
              { icon: '🚚', title: 'Free Shipping', sub: 'On orders over $75' },
              { icon: '🔄', title: '30-Day Returns', sub: 'No questions asked' },
              { icon: '🔒', title: 'Secure Checkout', sub: '256-bit SSL encryption' },
              { icon: '🎁', title: 'Gift Wrapping', sub: 'Available at checkout' },
            ].map(item => (
              <div key={item.title} className="trust-item">
                <span className="trust-icon">{item.icon}</span>
                <h4 className="trust-title">{item.title}</h4>
                <p className="trust-sub">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .trust-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
          }
          .trust-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 10px;
            padding: 32px 16px;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: var(--radius);
            transition: all var(--transition);
          }
          .trust-item:hover {
            border-color: var(--border-gold);
            transform: translateY(-4px);
          }
          .trust-icon { font-size: 2rem; }
          .trust-title { font-size: 1rem; font-family: var(--font-display); }
          .trust-sub { font-size: 13px; color: var(--text-secondary); }
          @media (max-width: 768px) {
            .trust-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 480px) {
            .trust-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </section>

      <style>{`
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        .cat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 32px 16px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          text-align: center;
          text-decoration: none;
          transition: all var(--transition);
          animation: fadeInUp 0.5s ease both;
          position: relative;
          overflow: hidden;
        }
        .cat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, transparent);
          opacity: 0;
          transition: opacity var(--transition);
        }
        .cat-card:hover {
          transform: translateY(-6px);
          border-color: var(--border-gold);
          box-shadow: var(--shadow-gold);
        }
        .cat-emoji { font-size: 2.4rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4)); }
        .cat-name { font-family: var(--font-display); font-size: 1rem; color: var(--text-primary); }
        .cat-desc { font-size: 12px; color: var(--text-secondary); }
        .cat-arrow { font-size: 1.1rem; transition: transform var(--transition); }
        .cat-card:hover .cat-arrow { transform: translateX(4px); }
        @media (max-width: 900px) {
          .categories-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 480px) {
          .categories-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
}
