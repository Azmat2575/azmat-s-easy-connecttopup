import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  useResellerProfile, 
  useResellerWallet, 
  useResellerStats,
  useSubResellers 
} from '@/hooks/useResellerData';
import {
  Wallet,
  TrendingUp,
  Users,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Activity,
} from 'lucide-react';

const ResellerDashboard = () => {
  const { data: profile, isLoading: profileLoading } = useResellerProfile();
  const { data: wallet, isLoading: walletLoading } = useResellerWallet();
  const { data: stats, isLoading: statsLoading } = useResellerStats();
  const { data: subResellers } = useSubResellers();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (profileLoading || walletLoading || statsLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Wallet Balance',
      value: formatCurrency(Number(wallet?.balance || 0)),
      icon: Wallet,
      change: '+12%',
      positive: true,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(stats?.monthlyRevenue || 0),
      icon: DollarSign,
      change: '+8%',
      positive: true,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Commission Earned',
      value: formatCurrency(Number(profile?.total_commission || 0)),
      icon: TrendingUp,
      change: '+15%',
      positive: true,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Sub-Resellers',
      value: subResellers?.length || 0,
      icon: Users,
      change: '+2',
      positive: true,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reseller Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {profile?.business_name || 'Reseller'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <Award className="h-3 w-3" />
            {profile?.reseller_levels?.name || 'Standard'}
          </Badge>
          <Badge variant={profile?.is_active ? 'default' : 'destructive'}>
            {profile?.is_active ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center gap-1 text-sm">
                    {stat.positive ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span className={stat.positive ? 'text-green-500' : 'text-red-500'}>
                      {stat.change}
                    </span>
                    <span className="text-muted-foreground">vs last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today's Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-500">
              {formatCurrency(stats?.dailyRevenue || 0)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {stats?.totalTransactions || 0} transactions this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today's Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-500">
              {formatCurrency(stats?.dailyProfit || 0)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Commission rate: {profile?.reseller_levels?.commission_percentage || 0}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatCurrency(Number(profile?.total_sales || 0))}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Lifetime sales volume
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Activity & White Label Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Account Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">White Label</span>
              <Badge variant={profile?.white_label_enabled ? 'default' : 'secondary'}>
                {profile?.white_label_enabled ? 'Enabled' : 'Disabled'}
              </Badge>
            </div>
            {profile?.white_label_domain && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Domain</span>
                <span className="font-mono text-sm">{profile.white_label_domain}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Level</span>
              <Badge variant="outline">{profile?.reseller_levels?.name || 'Standard'}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Discount Rate</span>
              <span className="font-semibold">
                {profile?.reseller_levels?.discount_percentage || 0}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Sub-Reseller Network
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-4">
              <p className="text-4xl font-bold">{subResellers?.length || 0}</p>
              <p className="text-muted-foreground">Active Sub-Resellers</p>
            </div>
            {subResellers && subResellers.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Recent Additions</p>
                {subResellers.slice(0, 3).map((reseller: any) => (
                  <div key={reseller.id} className="flex items-center justify-between text-sm">
                    <span>{reseller.business_name || reseller.profiles?.full_name}</span>
                    <Badge variant="outline" className="text-xs">
                      {reseller.reseller_levels?.name}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResellerDashboard;
