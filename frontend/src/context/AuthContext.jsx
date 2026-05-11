import { useState, useEffect } from 'react';
import { authService } from '../api/services';
import { AuthContext } from './AuthContextProvider';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user and token
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      queueMicrotask(() => setUser(JSON.parse(storedUser)));
    }
    // Mark as loading complete (no setState call in effect body)
    queueMicrotask(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      if (response.token && response.user) {
        setUser(response.user);
        return { success: true, user: response.user };
      }
      return { success: false, message: 'Login failed' };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authService.register(name, email, password);
      if (response.token && response.user) {
        setUser(response.user);
        return { success: true, user: response.user };
      }
      // Auto-login after registration
      return await login(email, password);
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}
