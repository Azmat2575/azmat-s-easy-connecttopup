import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import RechargePage from "./pages/RechargePage";
import TransferPage from "./pages/TransferPage";
import HistoryPage from "./pages/HistoryPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import BillsPage from "./pages/BillsPage";
import LoansPage from "./pages/LoansPage";
import SavingsPage from "./pages/SavingsPage";
import EarnPage from "./pages/EarnPage";
import GiftCardsPage from "./pages/GiftCardsPage";
import RequestTopupPage from "./pages/RequestTopupPage";
import QRPaymentsPage from "./pages/QRPaymentsPage";
import InsurancePage from "./pages/InsurancePage";
import DonationsPage from "./pages/DonationsPage";
import TicketsPage from "./pages/TicketsPage";
import EducationFeesPage from "./pages/EducationFeesPage";
import NotFound from "./pages/NotFound";
import AdminLayout from "./pages/admin/AdminLayout";
import ResellerLayout from "./pages/reseller/ResellerLayout";

const queryClient = new QueryClient();

// Protected route wrapper
const ProtectedRoute = ({ children, requireAdmin = false, requireReseller = false }: { children: React.ReactNode; requireAdmin?: boolean; requireReseller?: boolean }) => {
  const { user, isAdmin, isReseller, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  if (requireReseller && !isReseller) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

const AppRoutes = () => {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
      <Route path="/recharge" element={<RechargePage />} />
      <Route path="/transfer" element={<TransferPage />} />
      <Route path="/bills" element={<BillsPage />} />
      <Route path="/loans" element={<LoansPage />} />
      <Route path="/savings" element={<SavingsPage />} />
      <Route path="/earn" element={<EarnPage />} />
      <Route path="/gift-cards" element={<GiftCardsPage />} />
      <Route path="/request" element={<RequestTopupPage />} />
      <Route path="/qr-pay" element={<QRPaymentsPage />} />
      <Route path="/insurance" element={<InsurancePage />} />
      <Route path="/donations" element={<DonationsPage />} />
      <Route path="/tickets" element={<TicketsPage />} />
      <Route path="/education" element={<EducationFeesPage />} />
      <Route 
        path="/history" 
        element={
          <ProtectedRoute>
            <HistoryPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute requireAdmin>
            <AdminLayout />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/reseller/*" 
        element={
          <ProtectedRoute requireReseller>
            <ResellerLayout />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;