import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { getToken, setToken, removeToken } from '../utils/tokenStorage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = getToken();
        const currentUser = authService.getCurrentUser();
        
        // Restore user from localStorage if both token and user exist
        if (token && currentUser) {
          setUser(currentUser);
          console.log('✓ User restored from localStorage:', currentUser.email, 'Role:', currentUser.role);
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        // Clear invalid auth data
        authService.logout();
        removeToken();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login({ email, password });
      const jwtData = response.data;
      
      // Backend returns: { token, type, email, role }
      const token = jwtData.token;
      const user = authService.createUserFromResponse(jwtData);
      
      setToken(token);
      authService.setCurrentUser(user);
      setUser(user);
      
      console.log('✓ Login successful:', user.email, 'Role:', user.role);
      return { success: true, data: user };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      setError(errorMessage);
      console.error('Login error:', errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.register(userData);
      const jwtData = response.data;
      
      // Backend returns: { token, type, email, role }
      const token = jwtData.token;
      const user = authService.createUserFromResponse(jwtData);
      
      setToken(token);
      authService.setCurrentUser(user);
      setUser(user);
      
      console.log('✓ Registration successful:', user.email, 'Role:', user.role);
      return { success: true, data: user };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed';
      setError(errorMessage);
      console.error('Registration error:', errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    removeToken();
    setUser(null);
    setError(null);
    console.log('✓ Logged out');
  }, []);

  // More reliable authentication check
  const isAuthenticated = !!(user && getToken());

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
