import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useResellerProfile, useResellerStats, useResellerTransactions } from '@/hooks/useResellerData';
import { format } from 'date-fns';
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Award,
  ArrowUpRight,
  Target,
  Zap,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const ResellerCommissions = () => {
  const { data: profile, isLoading } = useResellerProfile();
  const { data: stats } = useResellerStats();
  const { data: transactions } = useResellerTransactions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  const commissionRate = Number(profile?.reseller_levels?.commission_percentage || 0);
  const nextLevel = {
    name: 'Gold',
    minSales: 500000,
    commission: 5,
  };
  
  const currentSales = Number(profile?.total_sales || 0);
  const progressToNext = Math.min((currentSales / nextLevel.minSales) * 100, 100);
  
  // Filter commission transactions
  const commissionTxns = transactions?.filter(t => t.profit && Number(t.profit) > 0) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Commission Tracking</h1>
        <p className="text-muted-foreground">Track your earnings and level progress</p>
      </div>

      {/* Commission Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Commission Earned</p>
                <p className="text-3xl font-bold mt-2 text-green-500">
                  {formatCurrency(Number(profile?.total_commission || 0))}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Lifetime earnings</p>
              </div>
              <div className="p-3 rounded-xl bg-green-500/10">
                <DollarSign className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Profit</p>
                <p className="text-3xl font-bold mt-2 text-purple-500">
                  {formatCurrency(stats?.monthlyProfit || 0)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">This month</p>
              </div>
              <div className="p-3 rounded-xl bg-purple-500/10">
                <Calendar className="h-6 w-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Commission Rate</p>
                <p className="text-3xl font-bold mt-2">{commissionRate}%</p>
                <Badge variant="outline" className="mt-1">
                  <Award className="h-3 w-3 mr-1" />
                  {profile?.reseller_levels?.name || 'Standard'}
                </Badge>
              </div>
              <div className="p-3 rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Level Progress
          </CardTitle>
          <CardDescription>
            Progress towards next reseller level
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-lg px-4 py-2">
                {profile?.reseller_levels?.name || 'Standard'}
              </Badge>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              <Badge className="text-lg px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500">
                {nextLevel.name}
              </Badge>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Next level unlocks</p>
              <p className="font-semibold">{nextLevel.commission}% commission</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{formatCurrency(currentSales)} / {formatCurrency(nextLevel.minSales)}</span>
            </div>
            <Progress value={progressToNext} className="h-3" />
            <p className="text-xs text-muted-foreground">
              {formatCurrency(nextLevel.minSales - currentSales)} more in sales to reach {nextLevel.name}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold">{commissionRate}%</p>
              <p className="text-xs text-muted-foreground">Current Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{nextLevel.commission}%</p>
              <p className="text-xs text-muted-foreground">Next Level Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{profile?.reseller_levels?.discount_percentage || 0}%</p>
              <p className="text-xs text-muted-foreground">Purchase Discount</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats?.totalTransactions || 0}</p>
              <p className="text-xs text-muted-foreground">Monthly Transactions</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Commission History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Commission History
          </CardTitle>
          <CardDescription>
            Earnings from your transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {commissionTxns.length > 0 ? (
              commissionTxns.slice(0, 15).map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-green-500/10">
                      <DollarSign className="h-4 w-4 text-green-500" />
                    </div>
                    <div>
                      <p className="font-medium capitalize">{txn.type.replace('_', ' ')}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(txn.created_at), 'MMM d, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      {formatCurrency(Number(txn.amount))}
                    </p>
                    <p className="text-sm text-green-500">
                      +{formatCurrency(Number(txn.profit))} commission
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No commission earnings yet
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResellerCommissions;
