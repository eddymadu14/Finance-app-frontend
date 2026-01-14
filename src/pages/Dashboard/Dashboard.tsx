
import React from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';

const Dashboard = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow p-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p>Welcome to your financial dashboard.</p>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;


