import { BrowserRouter, Routes, Route, ScrollRestoration, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Success from './pages/Success';
import './styles/global.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  const { pathname } = useLocation();
  const noLayout = ['/auth', '/success'].includes(pathname);
  if (noLayout) return <>{children}</>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/"          element={<Home />} />
              <Route path="/shop"      element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart"      element={<Cart />} />
              <Route path="/checkout"  element={<Checkout />} />
              <Route path="/auth"      element={<Auth />} />
              <Route path="/success"   element={<Success />} />
              <Route path="*"          element={
                <div style={{ textAlign: 'center', padding: '120px 24px' }}>
                  <div style={{ fontSize: 64, marginBottom: 20 }}>🌌</div>
                  <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>404 — Page not found</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>This page doesn't exist in our universe.</p>
                  <a href="/" className="btn btn-gold">Go Home</a>
                </div>
              } />
            </Routes>
          </Layout>
          <Toast />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
