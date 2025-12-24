import React from 'react';
import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  Smartphone, 
  Send,
  AlertTriangle,
  DollarSign,
  Activity
} from 'lucide-react';
import StatsCard from '@/components/admin/StatsCard';
import { useAdminStats, useFraudAlerts } from '@/hooks/useAdminData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const AdminDashboard = () => {
  const { data: stats, isLoading } = useAdminStats();
  const { data: fraudAlerts } = useFraudAlerts();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your admin dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          icon={Users}
          trend="up"
          trendValue="Active users"
        />
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(stats?.totalRevenue || 0)}
          icon={DollarSign}
          trend="up"
          trendValue="All time"
        />
        <StatsCard
          title="Total Profit"
          value={formatCurrency(stats?.totalProfit || 0)}
          icon={TrendingUp}
          trend="up"
          trendValue="From all transactions"
        />
        <StatsCard
          title="Today's Transactions"
          value={stats?.todayTransactions || 0}
          subtitle={`Profit: ${formatCurrency(stats?.todayProfit || 0)}`}
          icon={Activity}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Transactions"
          value={stats?.totalTransactions || 0}
          icon={CreditCard}
        />
        <StatsCard
          title="Successful Recharges"
          value={stats?.successfulRecharges || 0}
          icon={Smartphone}
          trend="up"
          trendValue="Completed"
        />
        <StatsCard
          title="Pending Recharges"
          value={stats?.pendingRecharges || 0}
          icon={Smartphone}
          trend="neutral"
          trendValue="Awaiting processing"
        />
        <StatsCard
          title="Money Transfers"
          value={stats?.totalTransfers || 0}
          icon={Send}
        />
      </div>

      {fraudAlerts && fraudAlerts.length > 0 && (
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Fraud Alerts ({fraudAlerts.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {fraudAlerts.slice(0, 5).map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{alert.alert_type}</p>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    alert.severity === 'high' ? 'bg-red-500 text-white' :
                    alert.severity === 'medium' ? 'bg-yellow-500 text-black' :
                    'bg-blue-500 text-white'
                  }`}>
                    {alert.severity}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdminDashboard;
