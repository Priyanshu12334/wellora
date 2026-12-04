import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import LogoutLoader from '../components/LogoutLoader';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
  const checkAuth = async () => {
  const storedUser = localStorage.getItem('welloraUser');
  if (storedUser) {
  try {
  setUser(JSON.parse(storedUser));
  // Optionally verify token with backend here
  } catch (error) {
  console.error("Auth check failed", error);
  localStorage.removeItem('welloraUser');
  }
  }
  setLoading(false);
  };
  checkAuth();
  }, []);

  const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  localStorage.setItem('welloraUser', JSON.stringify(data));
  setUser(data);
  return data;
  };

  const signup = async (name, email, password) => {
  const { data } = await api.post('/auth/signup', { name, email, password });
  return data;
  };

  const logout = async () => {
    setLogoutLoading(true);
    const start = Date.now();
    try {
      // Call backend logout if needed
      // await api.post('/auth/logout');
    } finally {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 800 - elapsed);
      if (remaining > 0) {
        await new Promise(r => setTimeout(r, remaining));
      }
      localStorage.removeItem('welloraUser');
      setUser(null);
      setLogoutLoading(false);
    }
  };

  const updateOnboarding = (status) => {
  const updatedUser = { ...user, onboardingCompleted: status };
  localStorage.setItem('welloraUser', JSON.stringify(updatedUser));
  setUser(updatedUser);
  };

  // Call this after any profile update to keep context + localStorage in sync
  const updateUser = (updatedFields) => {
  const updatedUser = { ...user, ...updatedFields };
  localStorage.setItem('welloraUser', JSON.stringify(updatedUser));
  setUser(updatedUser);
  };

  return (
  <AuthContext.Provider value={{ user, login, signup, logout, loading, logoutLoading, updateOnboarding, updateUser }}>
  {children}
  {logoutLoading && <LogoutLoader />}
  </AuthContext.Provider>
  );
};
