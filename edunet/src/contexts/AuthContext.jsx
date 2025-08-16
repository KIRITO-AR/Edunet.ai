import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored authentication on app load
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      const authData = JSON.parse(storedAuth);
      if (authData.token) {
        // Verify token with backend
        verifyToken(authData.token);
      } else {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (token) => {
    try {
      const response = await authAPI.getMe(token);
      const authData = {
        userType: response.data.userType,
        user: response.data,
        token: token
      };
      
      localStorage.setItem('auth', JSON.stringify(authData));
      setIsAuthenticated(true);
      setUserType(response.data.userType);
      setUser(response.data);
    } catch (error) {
      // Token is invalid, clear storage
      localStorage.removeItem('auth');
      setIsAuthenticated(false);
      setUserType(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, type) => {
    try {
      const response = await authAPI.login({ email, password, userType: type });
      
      if (response.success) {
        const authData = {
          userType: response.data.userType,
          user: response.data,
          token: response.data.token
        };

        localStorage.setItem('auth', JSON.stringify(authData));
        setIsAuthenticated(true);
        setUserType(response.data.userType);
        setUser(response.data);

        return { success: true };
      } else {
        return { success: false, error: response.message };
      }
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      
      if (response.success) {
        const authData = {
          userType: response.data.userType,
          user: response.data,
          token: response.data.token
        };

        localStorage.setItem('auth', JSON.stringify(authData));
        setIsAuthenticated(true);
        setUserType(response.data.userType);
        setUser(response.data);

        return { success: true };
      } else {
        return { success: false, error: response.message };
      }
    } catch (error) {
      return { success: false, error: error.message || 'Registration failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('auth');
    setIsAuthenticated(false);
    setUserType(null);
    setUser(null);
  };

  const getToken = () => {
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      const authData = JSON.parse(storedAuth);
      return authData.token;
    }
    return null;
  };

  const value = {
    isAuthenticated,
    userType,
    user,
    loading,
    login,
    register,
    logout,
    getToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
