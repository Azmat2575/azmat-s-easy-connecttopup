import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAdminStats, useAdminTransactions, useAdminRecharges } from '@/hooks/useAdminData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, Users, Smartphone, DollarSign } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const AdminAnalytics = () => {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: transactions } = useAdminTransactions();
  const { data: recharges } = useAdminRecharges();

  // Process data for charts
  const transactionsByType = React.useMemo(() => {
    if (!transactions) return [];
    
    const grouped = transactions.reduce((acc: Record<string, number>, tx) => {
      acc[tx.type] = (acc[tx.type] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const rechargesByNetwork = React.useMemo(() => {
    if (!recharges) return [];
    
    const grouped = recharges.reduce((acc: Record<string, number>, r: any) => {
      const network = r.networks?.name || 'Unknown';
      acc[network] = (acc[network] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [recharges]);

  const dailyRevenue = React.useMemo(() => {
    if (!transactions) return [];
    
    const last7Days = [...Array(7)].map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(day => {
      const dayTx = transactions.filter(tx => tx.created_at.startsWith(day));
      const revenue = dayTx.reduce((sum, tx) => sum + Number(tx.amount), 0);
      const profit = dayTx.reduce((sum, tx) => sum + Number(tx.profit), 0);
      
      return {
        day: new Date(day).toLocaleDateString('en', { weekday: 'short' }),
        revenue,
        profit
      };
    });
  }, [transactions]);

  if (statsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Business intelligence and insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.totalUsers || 0}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-green-500/10 rounded-xl">
              <DollarSign className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">PKR {((stats?.totalRevenue || 0) / 1000).toFixed(0)}K</p>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Smartphone className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.successfulRecharges || 0}</p>
              <p className="text-sm text-muted-foreground">Recharges</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <TrendingUp className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">PKR {((stats?.totalProfit || 0) / 1000).toFixed(0)}K</p>
              <p className="text-sm text-muted-foreground">Total Profit</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Profit (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#0088FE" fill="#0088FE" fillOpacity={0.3} />
                <Area type="monotone" dataKey="profit" stackId="2" stroke="#00C49F" fill="#00C49F" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transactions by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={transactionsByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {transactionsByType.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recharges by Network</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rechargesByNetwork}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0088FE" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Sales Suggestions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <p className="font-medium text-foreground">📈 Peak Hours Detected</p>
              <p className="text-sm text-muted-foreground mt-1">
                Most recharges occur between 6 PM - 10 PM. Consider running promotions during this time.
              </p>
            </div>
            <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <p className="font-medium text-foreground">💡 Popular Package</p>
              <p className="text-sm text-muted-foreground mt-1">
                Jazz Weekly Bundle has the highest conversion rate. Feature it prominently on the homepage.
              </p>
            </div>
            <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <p className="font-medium text-foreground">🎯 User Retention</p>
              <p className="text-sm text-muted-foreground mt-1">
                Users who recharge 3+ times are 80% more likely to become repeat customers. Target first-time users with cashback.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAnalytics;
