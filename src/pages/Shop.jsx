import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import products from '../data/products.json';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books'];
const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Highest Rated' },
  { value: 'newest',     label: 'Newest First' },
];

const MAX_PRICE = Math.max(...products.map(p => p.price));

function SkeletonCard() {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
      <div className="skeleton" style={{ aspectRatio: '1', width: '100%' }} />
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="skeleton" style={{ height: 12, width: '40%', borderRadius: 4 }} />
        <div className="skeleton" style={{ height: 20, width: '85%', borderRadius: 4 }} />
        <div className="skeleton" style={{ height: 14, width: '60%', borderRadius: 4 }} />
        <div className="skeleton" style={{ height: 16, width: '50%', borderRadius: 4 }} />
      </div>
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'default');
  const [priceRange, setPriceRange] = useState([0, MAX_PRICE]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    if (category !== 'All') {
      list = list.filter(p => p.category === category);
    }

    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (inStockOnly) {
      list = list.filter(p => p.inStock);
    }

    switch (sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
      case 'newest':     list.sort((a, b) => b.id - a.id); break;
      default: break;
    }

    return list;
  }, [category, sort, priceRange, searchQuery, inStockOnly]);

  const handleCategory = (cat) => {
    setCategory(cat);
    setSearchParams({});
  };

  const resetFilters = () => {
    setCategory('All');
    setSort('default');
    setPriceRange([0, MAX_PRICE]);
    setSearchQuery('');
    setInStockOnly(false);
    setSearchParams({});
  };

  const hasActiveFilters = category !== 'All' || sort !== 'default' || priceRange[0] > 0 || priceRange[1] < MAX_PRICE || searchQuery || inStockOnly;

  return (
    <div>
      {/* Page Header */}
      <div className="page-hero">
        <div className="container">
          <p className="page-breadcrumb">Home / <span>Shop</span></p>
          <h1 style={{ fontSize: '2.4rem', marginBottom: 8 }}>Our Collection</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            {category !== 'All' ? ` in ${category}` : ''}
            {searchQuery ? ` for "${searchQuery}"` : ''}
          </p>
        </div>
      </div>

      <div className="container shop-layout">
        {/* Sidebar Filters */}
        <aside className={`shop-sidebar ${filtersOpen ? 'sidebar-open' : ''}`}>
          <div className="sidebar-inner">
            <div className="sidebar-header">
              <h3 className="sidebar-title">Filters</h3>
              {hasActiveFilters && (
                <button className="btn btn-ghost btn-sm" onClick={resetFilters}>Clear all</button>
              )}
            </div>

            {/* Search */}
            <div className="filter-section">
              <p className="filter-label">Search</p>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="form-input"
              />
            </div>

            {/* Categories */}
            <div className="filter-section">
              <p className="filter-label">Category</p>
              <div className="filter-cats">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`filter-cat-btn ${category === cat ? 'filter-cat-active' : ''}`}
                  >
                    {cat}
                    <span className="cat-count">
                      ({cat === 'All' ? products.length : products.filter(p => p.category === cat).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <p className="filter-label">Price Range</p>
              <div className="price-display">
                <span className="price-tag">${priceRange[0].toFixed(0)}</span>
                <span>—</span>
                <span className="price-tag">${priceRange[1].toFixed(0)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={MAX_PRICE}
                step={10}
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                className="range-input"
              />
              <input
                type="range"
                min={0}
                max={MAX_PRICE}
                step={10}
                value={priceRange[0]}
                onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
                className="range-input"
                style={{ marginTop: 4 }}
              />
            </div>

            {/* In Stock */}
            <div className="filter-section">
              <label className="toggle-label">
                <div className={`toggle ${inStockOnly ? 'toggle-on' : ''}`} onClick={() => setInStockOnly(s => !s)}>
                  <div className="toggle-thumb" />
                </div>
                <span>In Stock Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          {/* Toolbar */}
          <div className="shop-toolbar">
            <button
              className="btn btn-outline btn-sm mobile-filter-toggle"
              onClick={() => setFiltersOpen(f => !f)}
            >
              ⚙ {filtersOpen ? 'Hide' : 'Show'} Filters
            </button>
            <div className="toolbar-right">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="sort-select"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active filters chips */}
          {hasActiveFilters && (
            <div className="active-filters">
              {category !== 'All' && (
                <span className="filter-chip">
                  {category}
                  <button onClick={() => setCategory('All')}>×</button>
                </span>
              )}
              {searchQuery && (
                <span className="filter-chip">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery('')}>×</button>
                </span>
              )}
              {inStockOnly && (
                <span className="filter-chip">
                  In Stock
                  <button onClick={() => setInStockOnly(false)}>×</button>
                </span>
              )}
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="products-grid">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3 className="empty-title">No products found</h3>
              <p className="empty-sub">Try adjusting your search or filters.</p>
              <button className="btn btn-outline" style={{ marginTop: 20 }} onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s` }} />
              ))}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .shop-layout {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 32px;
          padding-top: 40px;
          padding-bottom: 60px;
          align-items: start;
        }
        .shop-sidebar {
          position: sticky;
          top: 90px;
        }
        .sidebar-inner {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }
        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }
        .sidebar-title { font-size: 1rem; font-family: var(--font-display); }
        .filter-section { padding: 20px; border-bottom: 1px solid var(--border); }
        .filter-section:last-child { border-bottom: none; }
        .filter-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 600;
          margin-bottom: 12px;
          font-family: var(--font-mono);
        }
        .filter-cats { display: flex; flex-direction: column; gap: 4px; }
        .filter-cat-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          color: var(--text-secondary);
          background: transparent;
          cursor: pointer;
          transition: all var(--transition);
          text-align: left;
          width: 100%;
        }
        .filter-cat-btn:hover { background: var(--bg-card-hover); color: var(--text-primary); }
        .filter-cat-active { background: var(--gold-muted) !important; color: var(--gold) !important; font-weight: 600; }
        .cat-count { font-size: 12px; color: var(--text-muted); }
        .price-display { display: flex; gap: 8px; align-items: center; margin-bottom: 12px; font-family: var(--font-mono); font-size: 14px; color: var(--gold); }
        .price-tag { font-weight: 700; }
        .range-input {
          width: 100%;
          -webkit-appearance: none;
          height: 4px;
          border-radius: 2px;
          background: var(--bg-input);
          outline: none;
          cursor: pointer;
        }
        .range-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px; height: 18px;
          border-radius: 50%;
          background: var(--gold);
          cursor: pointer;
          border: 2px solid var(--bg-card);
          box-shadow: 0 0 8px rgba(201,168,76,0.4);
        }
        .toggle-label { display: flex; align-items: center; gap: 12px; cursor: pointer; font-size: 14px; color: var(--text-secondary); }
        .toggle {
          width: 44px; height: 24px;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: 100px;
          position: relative;
          transition: all var(--transition);
          cursor: pointer;
          flex-shrink: 0;
        }
        .toggle-on { background: var(--gold-muted); border-color: var(--gold); }
        .toggle-thumb {
          width: 18px; height: 18px;
          background: var(--text-muted);
          border-radius: 50%;
          position: absolute;
          top: 2px; left: 2px;
          transition: all var(--transition);
        }
        .toggle-on .toggle-thumb { left: 22px; background: var(--gold); }

        .shop-main {}
        .shop-toolbar {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border);
        }
        .toolbar-right { display: flex; align-items: center; gap: 12px; }
        .sort-select {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 9px 16px;
          color: var(--text-primary);
          font-size: 14px;
          cursor: pointer;
          outline: none;
          font-family: var(--font-body);
          transition: border-color var(--transition);
        }
        .sort-select:focus { border-color: var(--gold); }
        .mobile-filter-toggle { display: none; }
        .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
        .filter-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--gold-muted);
          color: var(--gold);
          border: 1px solid var(--border-gold);
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 13px;
        }
        .filter-chip button {
          color: var(--gold);
          font-size: 16px;
          line-height: 1;
          cursor: pointer;
          background: none;
          border: none;
        }

        @media (max-width: 900px) {
          .shop-layout { grid-template-columns: 1fr; }
          .shop-sidebar {
            position: static;
            display: none;
          }
          .shop-sidebar.sidebar-open { display: block; }
          .mobile-filter-toggle { display: flex !important; }
          .shop-toolbar { justify-content: space-between; }
        }
      `}</style>
    </div>
  );
}
