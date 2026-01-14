
import React, { useEffect, useState } from 'react';
import { apiClient } from '../../api/apiClient';

interface Wallet {
  userId: string;
  balance: number;
}

const Wallets = () => {
  const [wallet, setWallet] = useState<Wallet | null>(null);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || '';
    apiClient.get(`/wallets/${userId}`)
      .then(res => setWallet(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Wallet</h2>
      <p>Balance: ${wallet?.balance || 0}</p>
    </div>
  );
};

export default Wallets;


