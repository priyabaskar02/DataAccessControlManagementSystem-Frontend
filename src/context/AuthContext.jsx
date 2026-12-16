
import React, { createContext, useContext, useMemo, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dac_user') || 'null'); }
    catch { return null; }
  });

  const login = async (credentials) => {
    const result = await authApi.login(credentials);
    setUser(result.user);
    return result;
  };
  const logout = () => {
    localStorage.removeItem('dac_token');
    localStorage.removeItem('dac_user');
    setUser(null);
  };
  const value = useMemo(() => ({ user, login, logout, isAuthenticated: !!localStorage.getItem('dac_token') }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}