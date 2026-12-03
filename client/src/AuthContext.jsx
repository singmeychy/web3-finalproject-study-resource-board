import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from './api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // One flash message shared across pages (success after redirects, etc.)
  const [flash, setFlash] = useState(null); // { type: 'success' | 'error', text }

  useEffect(() => {
    api.me().then((d) => setUser(d.user)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  const showFlash = useCallback((type, text) => setFlash({ type, text }), []);
  const clearFlash = useCallback(() => setFlash(null), []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, flash, showFlash, clearFlash }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
