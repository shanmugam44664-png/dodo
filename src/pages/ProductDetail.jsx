import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import products from '../data/products.json';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

function StarRating({ rating, reviews }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div className="stars" style={{ fontSize: 18 }}>
        {[1,2,3,4,5].map(i => (
          <span key={i} style={{ opacity: i <= Math.round(rating) ? 1 : 0.2 }}>★</span>
        ))}
      </div>
      <span style={{ color: 'var(--gold)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{rating}</span>
      <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>({reviews?.toLocaleString()} reviews)</span>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === +id);
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('description');

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '120px 24px' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>😕</div>
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-gold" style={{ marginTop: 24, display: 'inline-flex' }}>Back to Shop</Link>
      </div>
    );
  }

  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="page-hero" style={{ padding: '32px 0 20px', textAlign: 'left' }}>
        <div className="container">
          <p className="page-breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
          </p>
        </div>
      </div>

      <div className="container pd-layout">
        {/* Images */}
        <div className="pd-gallery">
          <div className="pd-main-img-wrap">
            <img
              src={product.images?.[selectedImg] || product.image}
              alt={product.name}
              className="pd-main-img"
              onError={e => { e.target.src = product.image; }}
            />
            {product.badge && (
              <span className={`badge pd-badge ${
                product.badge === 'Sale' ? 'badge-sale' :
                product.badge === 'New'  ? 'badge-new'  : 'badge-gold'
              }`}>
                {product.badge}
              </span>
            )}
            {discount && <span className="pd-discount-chip">-{discount}%</span>}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="pd-thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`pd-thumb ${selectedImg === i ? 'pd-thumb-active' : ''}`}
                >
                  <img src={img} alt={`View ${i + 1}`} onError={e => { e.target.src = product.image; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="pd-info">
          <p className="pd-category">{product.category}</p>
          <h1 className="pd-title">{product.name}</h1>
          <StarRating rating={product.rating} reviews={product.reviews} />

          <div className="pd-pricing">
            <span className="price-current" style={{ fontSize: '2rem' }}>${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="price-original" style={{ fontSize: '1.2rem' }}>${product.originalPrice.toFixed(2)}</span>
            )}
            {discount && (
              <span className="price-discount">Save {discount}%</span>
            )}
          </div>

          {/* Stock */}
          <div className="pd-stock">
            <span className={`stock-dot ${product.inStock ? 'stock-in' : 'stock-out'}`} />
            <span>{product.inStock ? 'In Stock — Ready to Ship' : 'Out of Stock'}</span>
          </div>

          {/* Quantity */}
          <div className="pd-qty-section">
            <p className="pd-field-label">Quantity</p>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="pd-actions">
            <button
              className="btn btn-gold btn-lg"
              style={{ flex: 2 }}
              disabled={!product.inStock}
              onClick={() => {
                addToCart(product, quantity);
              }}
            >
              {product.inStock ? '🛒 Add to Cart' : 'Out of Stock'}
            </button>
            <button
              className="btn btn-outline btn-lg"
              style={{ flex: 1 }}
              disabled={!product.inStock}
              onClick={() => {
                addToCart(product, quantity);
                navigate('/cart');
              }}
            >
              Buy Now
            </button>
          </div>

          {/* Tags */}
          {product.tags && (
            <div className="pd-tags">
              {product.tags.map(tag => (
                <span key={tag} className="pd-tag">#{tag}</span>
              ))}
            </div>
          )}

          {/* Perks */}
          <div className="pd-perks">
            {[
              { icon: '🚚', text: 'Free shipping over $75' },
              { icon: '🔄', text: '30-day free returns' },
              { icon: '🔒', text: 'Secure checkout' },
            ].map(perk => (
              <div key={perk.text} className="pd-perk">
                <span>{perk.icon}</span>
                <span>{perk.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container pd-tabs-section">
        <div className="pd-tabs">
          {['description', 'specifications', 'reviews'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pd-tab ${tab === t ? 'pd-tab-active' : ''}`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div className="pd-tab-content">
          {tab === 'description' && (
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: 16, maxWidth: 720 }}>
              {product.description}
            </p>
          )}
          {tab === 'specifications' && (
            <table className="specs-table">
              <tbody>
                <tr><td>Category</td><td>{product.category}</td></tr>
                <tr><td>Rating</td><td>{product.rating} / 5.0</td></tr>
                <tr><td>Reviews</td><td>{product.reviews?.toLocaleString()}</td></tr>
                <tr><td>Availability</td><td>{product.inStock ? 'In Stock' : 'Out of Stock'}</td></tr>
                <tr><td>SKU</td><td>LUXE-{String(product.id).padStart(5, '0')}</td></tr>
                {product.tags?.map(tag => (
                  <tr key={tag}><td>Tag</td><td>#{tag}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'reviews' && (
            <div className="reviews-section">
              <div className="reviews-summary">
                <div className="reviews-score">
                  <span className="reviews-big-num">{product.rating}</span>
                  <div className="stars" style={{ fontSize: 24 }}>
                    {[1,2,3,4,5].map(i => <span key={i} style={{ opacity: i <= Math.round(product.rating) ? 1 : 0.2 }}>★</span>)}
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Based on {product.reviews?.toLocaleString()} reviews</span>
                </div>
              </div>
              {[
                { name: 'Sarah M.', rating: 5, text: 'Absolutely love this product! The quality is exceptional and it arrived beautifully packaged. Will definitely buy again.', date: '2 days ago' },
                { name: 'James K.', rating: 4, text: 'Great quality for the price. Shipping was fast and packaging was premium. Minor points off for the manual being unclear.', date: '1 week ago' },
                { name: 'Priya T.', rating: 5, text: 'Exceeded my expectations. Worth every penny. The craftsmanship is outstanding — you can feel the quality immediately.', date: '2 weeks ago' },
              ].map((review, i) => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <div className="reviewer-avatar">{review.name[0]}</div>
                    <div>
                      <p className="reviewer-name">{review.name}</p>
                      <p className="reviewer-date">{review.date}</p>
                    </div>
                    <div className="stars" style={{ marginLeft: 'auto' }}>
                      {[1,2,3,4,5].map(i => <span key={i} style={{ opacity: i <= review.rating ? 1 : 0.2, fontSize: 14 }}>★</span>)}
                    </div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">More Like This</span>
              <h2 className="section-title">Related Products</h2>
            </div>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .pd-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          padding-top: 40px;
          padding-bottom: 60px;
          align-items: start;
        }
        .pd-main-img-wrap {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          aspect-ratio: 1;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
        }
        .pd-main-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .pd-main-img-wrap:hover .pd-main-img { transform: scale(1.04); }
        .pd-badge { position: absolute; top: 16px; left: 16px; }
        .pd-discount-chip {
          position: absolute;
          top: 16px; right: 16px;
          background: var(--gold);
          color: #000;
          font-size: 13px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 100px;
          font-family: var(--font-mono);
        }
        .pd-thumbs {
          display: flex;
          gap: 10px;
          margin-top: 12px;
        }
        .pd-thumb {
          width: 72px; height: 72px;
          border-radius: 8px;
          overflow: hidden;
          border: 2px solid var(--border);
          cursor: pointer;
          transition: border-color var(--transition);
          flex-shrink: 0;
          background: var(--bg-secondary);
        }
        .pd-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .pd-thumb-active { border-color: var(--gold); }
        .pd-thumb:hover { border-color: var(--border-gold); }

        .pd-info { display: flex; flex-direction: column; gap: 20px; }
        .pd-category {
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 600;
          font-family: var(--font-mono);
        }
        .pd-title { font-size: clamp(1.6rem, 3vw, 2.4rem); }
        .pd-pricing { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
        .pd-stock { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-secondary); }
        .stock-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .stock-in { background: var(--success); box-shadow: 0 0 8px rgba(76,175,125,0.5); }
        .stock-out { background: var(--error); }
        .pd-qty-section { display: flex; flex-direction: column; gap: 10px; }
        .pd-field-label { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-secondary); font-weight: 500; }
        .pd-actions { display: flex; gap: 12px; }
        .pd-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .pd-tag {
          padding: 4px 12px;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 12px;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .pd-perks {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 20px;
          background: var(--bg-secondary);
          border-radius: var(--radius);
          border: 1px solid var(--border);
        }
        .pd-perk { display: flex; gap: 10px; font-size: 14px; color: var(--text-secondary); }

        .pd-tabs-section { padding: 40px 0 64px; }
        .pd-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin-bottom: 32px; }
        .pd-tab {
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
          cursor: pointer;
          background: none;
          transition: all var(--transition);
          letter-spacing: 0.04em;
          font-family: var(--font-body);
        }
        .pd-tab:hover { color: var(--text-primary); }
        .pd-tab-active { color: var(--gold) !important; border-bottom-color: var(--gold); }

        .specs-table { width: 100%; max-width: 600px; border-collapse: collapse; }
        .specs-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); font-size: 14px; }
        .specs-table td:first-child { color: var(--text-secondary); width: 40%; }
        .specs-table td:last-child { color: var(--text-primary); font-weight: 500; }

        .reviews-section { display: flex; flex-direction: column; gap: 20px; max-width: 720px; }
        .reviews-summary { padding: 24px; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); }
        .reviews-score { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
        .reviews-big-num { font-family: var(--font-display); font-size: 3.5rem; color: var(--gold); font-weight: 700; line-height: 1; }
        .review-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; display: flex; flex-direction: column; gap: 12px; }
        .review-header { display: flex; align-items: center; gap: 12px; }
        .reviewer-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--gold-muted); color: var(--gold); display: flex; align-items: center; justify-content: center; font-weight: 700; border: 1px solid var(--border-gold); flex-shrink: 0; }
        .reviewer-name { font-weight: 600; font-size: 14px; }
        .reviewer-date { font-size: 12px; color: var(--text-muted); }
        .review-text { color: var(--text-secondary); font-size: 14px; line-height: 1.7; }

        @media (max-width: 900px) {
          .pd-layout { grid-template-columns: 1fr; gap: 40px; }
        }
        @media (max-width: 600px) {
          .pd-actions { flex-direction: column; }
          .pd-thumbs { flex-wrap: wrap; }
        }
      `}</style>
    </div>
  );
}
