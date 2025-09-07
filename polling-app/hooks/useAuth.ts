import { useState, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is already logged in (e.g., from localStorage or cookies)
    const checkAuthStatus = () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.error('Error checking auth status:', err);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // This is a placeholder for actual API call
      // In a real app, you would call your authentication API here
      console.log('Login attempt with:', { email, password });
      
      // Simulate successful login with mock user data
      const userData: User = {
        id: '1',
        name: 'Test User',
        email: email
      };
      
      // Store user data
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return true;
    } catch (err) {
      console.error('Login error:', err);
      setError('Failed to login');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // This is a placeholder for actual API call
      // In a real app, you would call your registration API here
      console.log('Register attempt with:', { name, email, password });
      
      // Simulate successful registration
      return true;
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to register');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };
}