
import React from 'react';
import { useAuthStore } from '../../store/authStore';

export const Header = () => {
  const { logout } = useAuthStore();
  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <h1>Financial App</h1>
      <button onClick={logout} className="hover:underline">Logout</button>
    </header>
  );
};

