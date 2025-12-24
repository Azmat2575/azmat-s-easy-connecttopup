import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Send, 
  Smartphone,
  Settings,
  TrendingUp,
  AlertTriangle,
  UserCog,
  Percent,
  Gift,
  BarChart3,
  Wallet,
  Package,
  Banknote,
  FileCheck,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/transactions', icon: CreditCard, label: 'Transactions' },
  { to: '/admin/recharges', icon: Smartphone, label: 'Recharges' },
  { to: '/admin/transfers', icon: Send, label: 'Transfers' },
  { to: '/admin/bills', icon: Zap, label: 'Bill Payments' },
  { to: '/admin/loans', icon: Banknote, label: 'Loans' },
  { to: '/admin/kyc', icon: FileCheck, label: 'KYC Verification' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/resellers', icon: UserCog, label: 'Resellers' },
  { to: '/admin/packages', icon: Package, label: 'Packages Engine' },
  { to: '/admin/networks', icon: Percent, label: 'Networks & Profit' },
  { to: '/admin/exchange-rates', icon: TrendingUp, label: 'Exchange Rates' },
  { to: '/admin/promo-codes', icon: Gift, label: 'Promo Codes' },
  { to: '/admin/fraud', icon: AlertTriangle, label: 'Fraud Alerts' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin/wallet', icon: Wallet, label: 'Business Wallet' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-lg font-bold text-foreground">Admin Panel</h2>
        <p className="text-sm text-muted-foreground">Manage your platform</p>
      </div>
      
      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
