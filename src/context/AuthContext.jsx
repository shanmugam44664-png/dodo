import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('luxe_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = useCallback((userData) => {
    const enriched = { ...userData, loginAt: new Date().toISOString() };
    localStorage.setItem('luxe_user', JSON.stringify(enriched));
    setUser(enriched);
    return true;
  }, []);

  const signup = useCallback((userData) => {
    // Store users list
    const users = JSON.parse(localStorage.getItem('luxe_users') || '[]');
    const exists = users.find(u => u.email === userData.email);
    if (exists) return false;
    const newUser = { ...userData, id: Date.now(), joinedAt: new Date().toISOString() };
    localStorage.setItem('luxe_users', JSON.stringify([...users, newUser]));
    localStorage.setItem('luxe_user', JSON.stringify(newUser));
    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('luxe_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
