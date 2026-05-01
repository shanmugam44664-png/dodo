import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const { login, signup } = useAuth();
  const { addToast } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (mode === 'signup' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (mode === 'signup' && form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    setTimeout(() => {
      if (mode === 'login') {
        const users = JSON.parse(localStorage.getItem('luxe_users') || '[]');
        const user = users.find(u => u.email === form.email && u.password === form.password);
        if (user) {
          login(user);
          addToast(`Welcome back, ${user.name}! 👋`, 'success');
          navigate('/');
        } else {
          setErrors({ general: 'Invalid email or password. Try signing up first.' });
        }
      } else {
        const ok = signup({ name: form.name, email: form.email, password: form.password });
        if (ok) {
          addToast(`Welcome to LUXE, ${form.name}! ✨`, 'success');
          navigate('/');
        } else {
          setErrors({ general: 'An account with this email already exists.' });
        }
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-container">
        <div className="auth-card animate-fadeInUp">
          {/* Logo */}
          <div className="auth-logo">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', justifyContent: 'center' }}>
              <span style={{ color: 'var(--gold)', fontSize: 22, filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.6))' }}>✦</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, letterSpacing: '0.18em' }}>LUXE</span>
            </Link>
          </div>

          {/* Toggle */}
          <div className="auth-toggle">
            <button
              className={`auth-toggle-btn ${mode === 'login' ? 'toggle-btn-active' : ''}`}
              onClick={() => { setMode('login'); setErrors({}); }}
            >
              Sign In
            </button>
            <button
              className={`auth-toggle-btn ${mode === 'signup' ? 'toggle-btn-active' : ''}`}
              onClick={() => { setMode('signup'); setErrors({}); }}
            >
              Create Account
            </button>
          </div>

          <h2 className="auth-title">
            {mode === 'login' ? 'Welcome back' : 'Join LUXE'}
          </h2>
          <p className="auth-sub">
            {mode === 'login' ? 'Sign in to your account to continue.' : 'Create your account and start shopping.'}
          </p>

          {errors.general && (
            <div className="auth-error-banner">
              <span>⚠</span> {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="John Doe"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@example.com"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={set('password')}
                placeholder="Min. 6 characters"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={set('confirm')}
                  placeholder="Re-enter your password"
                  className={`form-input ${errors.confirm ? 'input-error' : ''}`}
                />
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-gold btn-lg btn-full"
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? '⏳ Please wait...' : mode === 'login' ? '→ Sign In' : '✨ Create Account'}
            </button>
          </form>

          <p className="auth-footer-text">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErrors({}); }}
              className="auth-switch-btn"
            >
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>

          <div className="auth-divider"><span>Demo Credentials</span></div>
          <div className="demo-hint">
            <p>Create a new account to test the signup flow,<br />or sign in with an account you've created.</p>
          </div>
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 40px 24px;
        }
        .auth-bg {
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(74,158,232,0.04) 0%, transparent 60%),
            var(--bg-primary);
          z-index: 0;
        }
        .auth-container { position: relative; z-index: 1; width: 100%; max-width: 440px; }
        .auth-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 48px 40px;
          box-shadow: var(--shadow-lg), 0 0 60px rgba(201,168,76,0.05);
        }
        .auth-logo { text-align: center; margin-bottom: 32px; }
        .auth-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 4px;
          margin-bottom: 28px;
          gap: 4px;
        }
        .auth-toggle-btn {
          padding: 10px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          background: transparent;
          transition: all var(--transition);
          cursor: pointer;
          font-family: var(--font-body);
        }
        .auth-toggle-btn:hover { color: var(--text-primary); }
        .toggle-btn-active { background: var(--bg-card); color: var(--text-primary); box-shadow: var(--shadow-sm); }
        .auth-title { font-size: 1.6rem; margin-bottom: 8px; }
        .auth-sub { color: var(--text-secondary); font-size: 14px; margin-bottom: 24px; }
        .auth-error-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(224,90,90,0.1);
          border: 1px solid rgba(224,90,90,0.3);
          border-radius: var(--radius-sm);
          padding: 12px 16px;
          font-size: 14px;
          color: var(--error);
          margin-bottom: 20px;
        }
        .auth-form { display: flex; flex-direction: column; gap: 16px; }
        .input-error { border-color: var(--error) !important; box-shadow: 0 0 0 2px rgba(224,90,90,0.15) !important; }
        .field-error { font-size: 12px; color: var(--error); }
        .auth-footer-text { text-align: center; font-size: 14px; color: var(--text-secondary); margin-top: 20px; }
        .auth-switch-btn { color: var(--gold); background: none; border: none; cursor: pointer; font-size: 14px; font-weight: 600; text-decoration: underline; font-family: var(--font-body); }
        .auth-divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 20px 0 12px;
          color: var(--text-muted);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .auth-divider::before, .auth-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }
        .demo-hint {
          background: var(--bg-secondary);
          border: 1px dashed var(--border);
          border-radius: var(--radius-sm);
          padding: 14px 18px;
          text-align: center;
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        @media (max-width: 480px) {
          .auth-card { padding: 32px 24px; }
        }
      `}</style>
    </div>
  );
}
