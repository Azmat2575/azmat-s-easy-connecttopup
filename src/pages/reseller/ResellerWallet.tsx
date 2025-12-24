import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useResellerWallet, useResellerTransactions } from '@/hooks/useResellerData';
import { format } from 'date-fns';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Send,
  History,
  CreditCard,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

const ResellerWallet = () => {
  const { data: wallet, isLoading } = useResellerWallet();
  const { data: transactions } = useResellerTransactions();
  const [topupAmount, setTopupAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleTopup = () => {
    toast.info('Top-up request submitted. Please complete payment.');
    setTopupAmount('');
  };

  const handleWithdraw = () => {
    if (Number(withdrawAmount) > Number(wallet?.balance || 0)) {
      toast.error('Insufficient balance');
      return;
    }
    toast.info('Withdrawal request submitted. Processing within 24 hours.');
    setWithdrawAmount('');
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const quickAmounts = [1000, 5000, 10000, 25000, 50000, 100000];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Wallet Management</h1>
        <p className="text-muted-foreground">Manage your reseller wallet and transactions</p>
      </div>

      {/* Wallet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available Balance</p>
                <p className="text-4xl font-bold mt-2">
                  {formatCurrency(Number(wallet?.balance || 0))}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Currency: {wallet?.currency || 'PKR'}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-primary/10">
                <Wallet className="h-12 w-12 text-primary" />
              </div>
            </div>
            
            {wallet?.is_frozen && (
              <Badge variant="destructive" className="mt-4">
                Wallet Frozen - Contact Support
              </Badge>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-col justify-center h-full space-y-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full" size="lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Top Up Wallet
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Top Up Wallet</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-3 gap-2">
                    {quickAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        onClick={() => setTopupAmount(amount.toString())}
                        className={topupAmount === amount.toString() ? 'border-primary' : ''}
                      >
                        {formatCurrency(amount)}
                      </Button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <Label>Custom Amount</Label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={topupAmount}
                      onChange={(e) => setTopupAmount(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleTopup} className="w-full" disabled={!topupAmount}>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Proceed to Payment
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" size="lg">
                  <Send className="h-4 w-4 mr-2" />
                  Withdraw Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Funds</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Available Balance</p>
                    <p className="text-2xl font-bold">
                      {formatCurrency(Number(wallet?.balance || 0))}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Withdrawal Amount</Label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      max={Number(wallet?.balance || 0)}
                    />
                  </div>
                  <Button 
                    onClick={handleWithdraw} 
                    className="w-full" 
                    disabled={!withdrawAmount || Number(withdrawAmount) <= 0}
                  >
                    Request Withdrawal
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Withdrawals are processed within 24-48 hours
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Recent Transactions
          </CardTitle>
          <CardDescription>Your latest wallet transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions && transactions.length > 0 ? (
              transactions.slice(0, 10).map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      txn.type === 'deposit' || txn.type === 'commission'
                        ? 'bg-green-500/10'
                        : 'bg-red-500/10'
                    }`}>
                      {txn.type === 'deposit' || txn.type === 'commission' ? (
                        <ArrowDownRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium capitalize">{txn.type.replace('_', ' ')}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(txn.created_at), 'MMM d, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      txn.type === 'deposit' || txn.type === 'commission'
                        ? 'text-green-500'
                        : 'text-foreground'
                    }`}>
                      {txn.type === 'deposit' || txn.type === 'commission' ? '+' : '-'}
                      {formatCurrency(Number(txn.amount))}
                    </p>
                    <Badge variant={txn.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                      {txn.status}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No transactions found
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResellerWallet;
