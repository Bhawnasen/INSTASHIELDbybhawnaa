import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const API_BASE_URL = 'http://localhost:8000';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('shield_token') || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      const storedUser = localStorage.getItem('shield_user');
      const storedRole = localStorage.getItem('shield_role');
      if (storedUser) {
        setUser({ username: storedUser, role: storedRole || 'user' });
      }
    }
    setLoading(false);
  }, [token]);

  const login = async (username, password) => {
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || 'Authentication failed');
      }
      
      localStorage.setItem('shield_token', data.access_token);
      localStorage.setItem('shield_user', data.username);
      localStorage.setItem('shield_role', data.role || 'user');
      setToken(data.access_token);
      setUser({ username: data.username, role: data.role || 'user' });
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const register = async (username, email, password) => {
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || 'Registration failed');
      }
      
      localStorage.setItem('shield_token', data.access_token);
      localStorage.setItem('shield_user', data.username);
      localStorage.setItem('shield_role', 'user');
      setToken(data.access_token);
      setUser({ username: data.username, role: 'user' });
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('shield_token');
    localStorage.removeItem('shield_user');
    localStorage.removeItem('shield_role');
    setToken(null);
    setUser(null);
  };

  const getHeaders = () => {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, register, logout, getHeaders }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
