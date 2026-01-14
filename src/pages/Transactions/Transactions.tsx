
import React, { useEffect, useState } from 'react';
import { apiClient } from '../../api/apiClient';

interface Transaction {
  _id: string;
  senderId: string;
  receiverId: string;
  amount: number;
  status: string;
}

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    apiClient.get('/transactions')
      .then(res => setTransactions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Transactions</h2>
      <ul>
        {transactions.map(t => (
          <li key={t._id}>{t.senderId} → {t.receiverId}: ${t.amount} [{t.status}]</li>
        ))}
      </ul>
    </div>
  );
};

export default Transactions;

