import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function StarRating({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} stars`}>
      {[1,2,3,4,5].map(i => (
        <span key={i} className="star" style={{ opacity: i <= Math.round(rating) ? 1 : 0.25 }}>★</span>
      ))}
    </div>
  );
}

function discount(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round((1 - price / originalPrice) * 100);
}

export default function ProductCard({ product, style }) {
  const { addToCart } = useCart();
  const pct = discount(product.price, product.originalPrice);

  const badgeClass = {
    'Best Seller': 'badge-gold',
    'New':         'badge-new',
    'Sale':        'badge-sale',
    'Top Rated':   'badge-gold',
  }[product.badge] || 'badge-gold';

  return (
    <div className="product-card animate-fadeInUp" style={style}>
      {/* Image */}
      <Link to={`/product/${product.id}`} className="product-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&q=80'; }}
        />
        {product.badge && (
          <span className={`badge ${badgeClass} product-badge`}>{product.badge}</span>
        )}
        {!product.inStock && (
          <div className="product-oos-overlay">
            <span>Out of Stock</span>
          </div>
        )}
        {pct && <span className="product-discount-chip">-{pct}%</span>}
        <div className="product-hover-overlay">
          <button
            className="quick-add-btn"
            onClick={e => { e.preventDefault(); if (product.inStock) addToCart(product, 1); }}
            disabled={!product.inStock}
          >
            {product.inStock ? '+ Quick Add' : 'Out of Stock'}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-rating">
          <StarRating rating={product.rating} />
          <span className="product-review-count">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="product-pricing">
          <span className="price-current">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="price-original">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>

      <style>{`
        .product-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .product-card:hover {
          border-color: var(--border-gold);
          transform: translateY(-4px);
          box-shadow: var(--shadow-gold), var(--shadow-md);
        }
        .product-img-wrap {
          position: relative;
          display: block;
          overflow: hidden;
          aspect-ratio: 1;
          background: var(--bg-secondary);
          text-decoration: none;
        }
        .product-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .product-img { transform: scale(1.07); }
        .product-badge {
          position: absolute;
          top: 12px; left: 12px;
          z-index: 2;
        }
        .product-discount-chip {
          position: absolute;
          top: 12px; right: 12px;
          background: var(--gold);
          color: #000;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 100px;
          font-family: var(--font-mono);
        }
        .product-oos-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10,10,12,0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 3;
        }
        .product-oos-overlay span {
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 13px;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .product-hover-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 16px;
          opacity: 0;
          transition: opacity var(--transition);
          z-index: 4;
        }
        .product-card:hover .product-hover-overlay { opacity: 1; }
        .quick-add-btn {
          background: rgba(10,10,12,0.9);
          color: var(--gold);
          border: 1px solid var(--border-gold);
          padding: 10px 24px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: all var(--transition);
          backdrop-filter: blur(8px);
          font-family: var(--font-body);
        }
        .quick-add-btn:hover { background: var(--gold); color: #000; }
        .quick-add-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .product-info {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }
        .product-category {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 500;
        }
        .product-name {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--text-primary);
          line-height: 1.35;
          text-decoration: none;
          transition: color var(--transition);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-name:hover { color: var(--gold); }
        .product-rating {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .product-review-count { font-size: 12px; color: var(--text-muted); }
        .product-pricing { display: flex; align-items: center; gap: 10px; margin-top: 4px; }
      `}</style>
    </div>
  );
}
