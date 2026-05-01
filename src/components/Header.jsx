import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?q=${encodeURIComponent(search.trim())}`);
      setSearch('');
      setSearchOpen(false);
      setMenuOpen(false);
    }
  };

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
  ];

  const categories = ['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books'];

  return (
    <>
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container header-inner">

          {/* Logo */}
          <Link to="/" className="header-logo">
            <span className="logo-mark">✦</span>
            <span className="logo-text">LUXE</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="header-nav">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="nav-dropdown">
              <span className="nav-link">Categories ▾</span>
              <div className="dropdown-menu">
                {categories.map(cat => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="dropdown-item"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="header-actions">
            {/* Search */}
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(s => !s)}
              aria-label="Search"
            >
              🔍
            </button>

            {/* Auth */}
            {user ? (
              <div className="nav-dropdown">
                <button className="icon-btn user-btn">
                  <span className="user-avatar">{user.name?.[0]?.toUpperCase() || '👤'}</span>
                </button>
                <div className="dropdown-menu dropdown-right">
                  <div className="dropdown-header">
                    <div className="dropdown-name">{user.name}</div>
                    <div className="dropdown-email">{user.email}</div>
                  </div>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={logout}>Sign Out</button>
                </div>
              </div>
            ) : (
              <Link to="/auth" className="btn btn-outline btn-sm">Sign In</Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="cart-btn">
              <span className="cart-icon">🛒</span>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount > 99 ? '99+' : cartCount}</span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(m => !m)}
              aria-label="Menu"
            >
              <span className={menuOpen ? 'bar bar-open-1' : 'bar'} />
              <span className={menuOpen ? 'bar bar-open-2' : 'bar'} />
              <span className={menuOpen ? 'bar bar-open-3' : 'bar'} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="header-search-bar">
            <div className="container">
              <form onSubmit={handleSearch} className="search-form">
                <input
                  autoFocus
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search products, categories..."
                  className="search-input"
                />
                <button type="submit" className="btn btn-gold btn-sm">Search</button>
                <button type="button" onClick={() => setSearchOpen(false)} className="btn btn-ghost btn-sm">Cancel</button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-inner">
            <form onSubmit={handleSearch} className="mobile-search">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="form-input"
              />
            </form>
            <nav className="mobile-nav">
              {navItems.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mobile-divider" />
              <p className="mobile-cat-label">Categories</p>
              {categories.map(cat => (
                <Link
                  key={cat}
                  to={`/shop?category=${encodeURIComponent(cat)}`}
                  className="mobile-nav-link mobile-cat-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {cat}
                </Link>
              ))}
              <div className="mobile-divider" />
              {user ? (
                <button className="mobile-nav-link" onClick={() => { logout(); setMenuOpen(false); }}>
                  Sign Out ({user.name})
                </button>
              ) : (
                <Link to="/auth" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Sign In / Register
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}

      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(10,10,12,0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid transparent;
          transition: all 0.3s ease;
        }
        .header-scrolled {
          border-bottom-color: var(--border);
          background: rgba(10,10,12,0.97);
          box-shadow: var(--shadow-sm);
        }
        .header-inner {
          display: flex;
          align-items: center;
          gap: 24px;
          height: 70px;
        }
        .header-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          text-decoration: none;
        }
        .logo-mark {
          color: var(--gold);
          font-size: 20px;
          filter: drop-shadow(0 0 8px rgba(201,168,76,0.6));
        }
        .logo-text {
          font-family: var(--font-display);
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: var(--text-primary);
        }
        .header-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          flex: 1;
        }
        .nav-link {
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          transition: all var(--transition);
          letter-spacing: 0.02em;
          text-decoration: none;
          cursor: pointer;
        }
        .nav-link:hover, .nav-link-active { color: var(--text-primary); }
        .nav-link-active { color: var(--gold) !important; }

        .nav-dropdown { position: relative; }
        .nav-dropdown:hover .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
        .dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 8px;
          min-width: 200px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px);
          transition: all var(--transition);
          box-shadow: var(--shadow-lg);
          z-index: 100;
        }
        .dropdown-right { left: auto; right: 0; }
        .dropdown-header { padding: 10px 12px 8px; }
        .dropdown-name { font-weight: 600; font-size: 14px; }
        .dropdown-email { font-size: 12px; color: var(--text-secondary); }
        .dropdown-divider { height: 1px; background: var(--border); margin: 4px 0; }
        .dropdown-item {
          display: block;
          padding: 9px 14px;
          font-size: 14px;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          transition: all var(--transition);
          cursor: pointer;
          text-decoration: none;
          width: 100%;
          text-align: left;
        }
        .dropdown-item:hover { background: var(--bg-card-hover); color: var(--gold); }

        .header-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }

        .icon-btn {
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: transparent;
          font-size: 17px;
          transition: background var(--transition);
          cursor: pointer;
        }
        .icon-btn:hover { background: var(--bg-card); }

        .user-btn { background: var(--bg-card); border: 1px solid var(--border); }
        .user-avatar {
          width: 28px; height: 28px;
          background: var(--gold);
          color: #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          font-family: var(--font-body);
        }

        .cart-btn {
          position: relative;
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: transparent;
          font-size: 18px;
          transition: background var(--transition);
          text-decoration: none;
        }
        .cart-btn:hover { background: var(--bg-card); }
        .cart-badge {
          position: absolute;
          top: -3px; right: -4px;
          background: var(--gold);
          color: #000;
          font-size: 10px;
          font-weight: 700;
          min-width: 18px;
          height: 18px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          font-family: var(--font-mono);
          line-height: 1;
        }

        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; }
        .bar { display: block; width: 22px; height: 2px; background: var(--text-secondary); border-radius: 2px; transition: all 0.3s; }
        .bar-open-1 { transform: rotate(45deg) translate(4px, 7px); }
        .bar-open-2 { opacity: 0; }
        .bar-open-3 { transform: rotate(-45deg) translate(4px, -7px); }

        .header-search-bar {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
          padding: 14px 0;
          animation: fadeIn 0.2s ease;
        }
        .search-form { display: flex; gap: 10px; align-items: center; }
        .search-input {
          flex: 1;
          background: var(--bg-input);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 10px 16px;
          color: var(--text-primary);
          font-size: 15px;
          outline: none;
          transition: border-color var(--transition);
        }
        .search-input:focus { border-color: var(--gold); }
        .search-input::placeholder { color: var(--text-muted); }

        .mobile-menu {
          position: fixed;
          inset: 70px 0 0 0;
          background: var(--bg-primary);
          z-index: 999;
          overflow-y: auto;
          animation: fadeIn 0.25s ease;
        }
        .mobile-menu-inner { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .mobile-search input { width: 100%; }
        .mobile-nav { display: flex; flex-direction: column; }
        .mobile-nav-link {
          padding: 14px 0;
          font-size: 16px;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          transition: color var(--transition);
          cursor: pointer;
          background: none;
          text-align: left;
          font-family: var(--font-body);
        }
        .mobile-nav-link:hover { color: var(--gold); }
        .mobile-divider { height: 1px; background: var(--border); margin: 8px 0; }
        .mobile-cat-label { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); padding: 8px 0 4px; }
        .mobile-cat-link { padding: 10px 0; padding-left: 12px; font-size: 14px; }

        @media (max-width: 768px) {
          .header-nav { display: none; }
          .hamburger { display: flex; }
          .header-inner { gap: 12px; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none; }
        }
      `}</style>
    </>
  );
}
