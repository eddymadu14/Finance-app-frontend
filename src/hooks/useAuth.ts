
import { useState } from 'react';
import { apiClient } from '../api/apiClient';

export const useAuth = () => {
  const [user, setUser] = useState<{ id: string; role: string } | null>(null);

  const login = async (email: string, password: string) => {
    const res = await apiClient.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    // Decode JWT to get user info if needed
    setUser({ id: 'TODO', role: 'user' });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return { user, login, logout };
};

