import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Fetch current user info on startup if token exists
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await api.get('/showInfo');
          const userData = res.data.user || res.data;
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          if (res.data?.avatar) {
            //console.log("Setting avatar in localStorage:", res.data.avatar);
            localStorage.setItem('avatar', JSON.stringify(res.data.avatar || null));
          } else {
             localStorage.removeItem('avatar');
        }
          //localStorage.setItem('avatar', JSON.stringify(res.data.avatar || null));
          //console.log(JSON.parse(localStorage.getItem('avatar')));
        } catch (err) {
          console.error("Failed to fetch current user profile", err);
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    const response = await api.post('/login', { email, password });
    const { token: authToken, user: userData } = response.data;
    
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    return response.data;
  };

  const register = async (formData) => {
    const response = await api.post('/register', formData);
    const { token: authToken, user: userData } = response.data;
    
    if (authToken && userData) {
      setToken(authToken);
      setUser(userData);
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
    }
    return response.data;
  };

  const logout = async () => {
    try {
      if (token) {
        await api.post('/logout');
      }
    } catch (e) {
      console.warn("Logout endpoint call error", e);
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
