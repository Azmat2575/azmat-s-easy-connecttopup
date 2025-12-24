import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Loader2 } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AdminTransactions from './AdminTransactions';
import AdminUsers from './AdminUsers';
import AdminResellers from './AdminResellers';
import AdminNetworks from './AdminNetworks';
import AdminExchangeRates from './AdminExchangeRates';
import AdminAnalytics from './AdminAnalytics';
import AdminPackages from './AdminPackages';
import AdminBills from './AdminBills';
import AdminLoans from './AdminLoans';
import AdminKYC from './AdminKYC';

const AdminLayout = () => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <Routes>
          <Route index element={<AdminDashboard />} />
          <Route path="transactions" element={<AdminTransactions />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="resellers" element={<AdminResellers />} />
          <Route path="packages" element={<AdminPackages />} />
          <Route path="networks" element={<AdminNetworks />} />
          <Route path="exchange-rates" element={<AdminExchangeRates />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="bills" element={<AdminBills />} />
          <Route path="loans" element={<AdminLoans />} />
          <Route path="kyc" element={<AdminKYC />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminLayout;
