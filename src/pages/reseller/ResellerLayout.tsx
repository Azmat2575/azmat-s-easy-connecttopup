import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar';
import ResellerSidebar from '@/components/reseller/ResellerSidebar';
import ResellerDashboard from './ResellerDashboard';
import ResellerWallet from './ResellerWallet';
import ResellerCommissions from './ResellerCommissions';
import ResellerWhiteLabel from './ResellerWhiteLabel';
import ResellerSubResellers from './ResellerSubResellers';
import ResellerTransactions from './ResellerTransactions';

const ResellerLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <ResellerSidebar />
        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route path="/" element={<ResellerDashboard />} />
            <Route path="/wallet" element={<ResellerWallet />} />
            <Route path="/commissions" element={<ResellerCommissions />} />
            <Route path="/white-label" element={<ResellerWhiteLabel />} />
            <Route path="/sub-resellers" element={<ResellerSubResellers />} />
            <Route path="/transactions" element={<ResellerTransactions />} />
            <Route path="*" element={<Navigate to="/reseller" replace />} />
          </Routes>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ResellerLayout;
