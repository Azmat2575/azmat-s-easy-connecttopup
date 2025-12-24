import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  PiggyBank,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  TrendingUp,
  Sparkles,
  Gift
} from "lucide-react";

const SavingsPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [newPocketName, setNewPocketName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [depositAmount, setDepositAmount] = useState('');
  const [selectedPocket, setSelectedPocket] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);

  const { data: savingsPockets = [] } = useQuery({
    queryKey: ['savings-pockets', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from('savings_pockets')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const { data: savingsTransactions = [] } = useQuery({
    queryKey: ['savings-transactions', selectedPocket],
    queryFn: async () => {
      if (!selectedPocket) return [];
      const { data, error } = await supabase
        .from('savings_transactions')
        .select('*')
        .eq('pocket_id', selectedPocket)
        .order('created_at', { ascending: false })
        .limit(10);
      if (error) throw error;
      return data;
    },
    enabled: !!selectedPocket
  });

  const createPocketMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error('Not authenticated');
      const { error } = await supabase.from('savings_pockets').insert({
        user_id: user.id,
        name: newPocketName,
        target_amount: parseFloat(targetAmount) || 0
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Savings pocket created!');
      queryClient.invalidateQueries({ queryKey: ['savings-pockets'] });
      setNewPocketName('');
      setTargetAmount('');
      setIsCreateOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create pocket');
    }
  });

  const depositMutation = useMutation({
    mutationFn: async () => {
      if (!selectedPocket) throw new Error('No pocket selected');
      const amount = parseFloat(depositAmount);
      if (isNaN(amount) || amount <= 0) throw new Error('Invalid amount');

      // Get current pocket balance
      const { data: pocket } = await supabase
        .from('savings_pockets')
        .select('current_amount')
        .eq('id', selectedPocket)
        .single();

      const newBalance = (pocket?.current_amount || 0) + amount;

      // Update pocket balance
      await supabase
        .from('savings_pockets')
        .update({ current_amount: newBalance })
        .eq('id', selectedPocket);

      // Add transaction
      await supabase.from('savings_transactions').insert({
        pocket_id: selectedPocket,
        type: 'deposit',
        amount: amount,
        balance_after: newBalance
      });
    },
    onSuccess: () => {
      toast.success('Deposit successful!');
      queryClient.invalidateQueries({ queryKey: ['savings-pockets'] });
      queryClient.invalidateQueries({ queryKey: ['savings-transactions'] });
      setDepositAmount('');
      setIsDepositOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Deposit failed');
    }
  });

  const totalSavings = savingsPockets.reduce((sum: number, p: any) => sum + (p.current_amount || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Smart <span className="text-gradient">Savings</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Create savings pockets, set goals, and earn daily profits on your savings.
            </p>
          </div>

          {/* Total Savings Card */}
          <Card className="mb-8 bg-gradient-to-r from-primary to-accent text-primary-foreground overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IGZpbGw9InVybCgjYSkiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiLz48L3N2Zz4=')] opacity-50" />
            <CardContent className="p-8 relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-primary-foreground/80 mb-1">Total Savings</p>
                  <p className="text-4xl font-bold">PKR {totalSavings.toLocaleString()}</p>
                  <p className="text-primary-foreground/70 text-sm mt-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    Earning 0.01% daily profit
                  </p>
                </div>
                <PiggyBank className="h-20 w-20 opacity-20" />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="flex-1">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Pocket
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Savings Pocket</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Pocket Name</Label>
                    <Input
                      placeholder="e.g., Emergency Fund, Vacation"
                      value={newPocketName}
                      onChange={(e) => setNewPocketName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Target Amount (optional)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 50000"
                      value={targetAmount}
                      onChange={(e) => setTargetAmount(e.target.value)}
                    />
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={() => createPocketMutation.mutate()}
                    disabled={createPocketMutation.isPending || !newPocketName}
                  >
                    {createPocketMutation.isPending ? 'Creating...' : 'Create Pocket'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Savings Pockets */}
          {savingsPockets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {savingsPockets.map((pocket: any) => {
                const progress = pocket.target_amount > 0 
                  ? Math.min((pocket.current_amount / pocket.target_amount) * 100, 100) 
                  : 0;
                return (
                  <Card 
                    key={pocket.id}
                    className="cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => setSelectedPocket(pocket.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{pocket.name}</CardTitle>
                          <CardDescription>
                            Daily profit: {pocket.daily_profit_rate}%
                          </CardDescription>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Target className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold mb-3">
                        PKR {pocket.current_amount?.toLocaleString()}
                      </p>
                      {pocket.target_amount > 0 && (
                        <>
                          <Progress value={progress} className="h-2 mb-2" />
                          <p className="text-xs text-muted-foreground">
                            {progress.toFixed(0)}% of PKR {pocket.target_amount?.toLocaleString()} goal
                          </p>
                        </>
                      )}
                      <div className="mt-4 flex gap-2">
                        <Dialog open={isDepositOpen && selectedPocket === pocket.id} onOpenChange={setIsDepositOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              className="flex-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedPocket(pocket.id);
                                setIsDepositOpen(true);
                              }}
                            >
                              <ArrowUpRight className="h-4 w-4 mr-1" />
                              Deposit
                            </Button>
                          </DialogTrigger>
                          <DialogContent onClick={(e) => e.stopPropagation()}>
                            <DialogHeader>
                              <DialogTitle>Deposit to {pocket.name}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 pt-4">
                              <div className="space-y-2">
                                <Label>Amount</Label>
                                <Input
                                  type="number"
                                  placeholder="Enter amount"
                                  value={depositAmount}
                                  onChange={(e) => setDepositAmount(e.target.value)}
                                />
                              </div>
                              <Button 
                                className="w-full" 
                                onClick={() => depositMutation.mutate()}
                                disabled={depositMutation.isPending}
                              >
                                {depositMutation.isPending ? 'Processing...' : 'Deposit'}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline" className="flex-1">
                          <ArrowDownRight className="h-4 w-4 mr-1" />
                          Withdraw
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="mb-10">
              <CardContent className="p-12 text-center">
                <PiggyBank className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Savings Pockets Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Create your first savings pocket and start earning daily profits!
                </p>
                <Button onClick={() => setIsCreateOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Pocket
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Daily Profits</h3>
                <p className="text-sm text-muted-foreground">Earn 0.01% daily on savings</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <Target className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Goal Tracking</h3>
                <p className="text-sm text-muted-foreground">Set and track savings goals</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Gift className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Bonus Rewards</h3>
                <p className="text-sm text-muted-foreground">Extra rewards on milestones</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default SavingsPage;
