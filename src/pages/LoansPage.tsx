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
import { Slider } from "@/components/ui/slider";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Shield,
  Banknote,
  Calculator
} from "lucide-react";

const LoansPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedLoanType, setSelectedLoanType] = useState<string | null>(null);
  const [loanAmount, setLoanAmount] = useState<number>(5000);

  const { data: loanTypes = [] } = useQuery({
    queryKey: ['loan-types'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('loan_types')
        .select('*')
        .eq('is_active', true)
        .order('min_amount');
      if (error) throw error;
      return data;
    }
  });

  const { data: userLoans = [] } = useQuery({
    queryKey: ['user-loans', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from('user_loans')
        .select('*, loan_types(*)')
        .eq('user_id', user.id)
        .order('applied_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const applyLoanMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id || !selectedLoanType) throw new Error('Missing data');
      
      const loanType = loanTypes.find((lt: any) => lt.id === selectedLoanType);
      if (!loanType) throw new Error('Invalid loan type');

      const interestAmount = (loanAmount * loanType.interest_rate) / 100;
      const totalPayable = loanAmount + interestAmount;
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + loanType.tenure_days);

      const { error } = await supabase.from('user_loans').insert({
        user_id: user.id,
        loan_type_id: selectedLoanType,
        amount: loanAmount,
        interest_amount: interestAmount,
        total_payable: totalPayable,
        tenure_days: loanType.tenure_days,
        due_date: dueDate.toISOString()
      });

      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Loan application submitted! We will review and get back to you.');
      queryClient.invalidateQueries({ queryKey: ['user-loans'] });
      setSelectedLoanType(null);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to apply for loan');
    }
  });

  const selectedType = loanTypes.find((lt: any) => lt.id === selectedLoanType);
  const interestAmount = selectedType ? (loanAmount * selectedType.interest_rate) / 100 : 0;
  const totalPayable = loanAmount + interestAmount;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'rejected': return 'bg-destructive text-destructive-foreground';
      case 'disbursed': return 'bg-primary text-primary-foreground';
      case 'repaid': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Instant <span className="text-gradient">Micro Loans</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get quick cash when you need it. Low interest rates, flexible repayment, no hidden charges.
            </p>
          </div>

          {/* Active Loans */}
          {userLoans.filter((loan: any) => ['approved', 'disbursed'].includes(loan.status)).length > 0 && (
            <Card className="mb-8 border-warning/30 bg-warning/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-warning" />
                  Active Loans
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userLoans
                  .filter((loan: any) => ['approved', 'disbursed'].includes(loan.status))
                  .map((loan: any) => (
                    <div key={loan.id} className="bg-card rounded-lg p-4 border">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-semibold">PKR {loan.amount?.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{loan.loan_types?.name}</p>
                        </div>
                        <Badge className={getStatusColor(loan.status)}>
                          {loan.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Total Payable</span>
                          <span className="font-medium">PKR {loan.total_payable?.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Due Date</span>
                          <span className="font-medium">{new Date(loan.due_date).toLocaleDateString()}</span>
                        </div>
                        <Progress value={60} className="h-2" />
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          )}

          {/* Loan Types */}
          <h2 className="text-xl font-semibold mb-4">Choose Loan Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {loanTypes.map((loanType: any) => {
              const isSelected = selectedLoanType === loanType.id;
              return (
                <Card 
                  key={loanType.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => {
                    setSelectedLoanType(isSelected ? null : loanType.id);
                    setLoanAmount(loanType.min_amount);
                  }}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{loanType.name}</CardTitle>
                        <CardDescription>{loanType.description}</CardDescription>
                      </div>
                      <Badge variant="secondary">{loanType.interest_rate}%</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Amount Range</span>
                        <span className="font-medium">
                          PKR {loanType.min_amount?.toLocaleString()} - {loanType.max_amount?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tenure</span>
                        <span className="font-medium">{loanType.tenure_days} days</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Loan Calculator */}
          {selectedType && (
            <Card className="mb-10 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Loan Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Loan Amount: PKR {loanAmount.toLocaleString()}</Label>
                  <Slider
                    value={[loanAmount]}
                    onValueChange={([value]) => setLoanAmount(value)}
                    min={selectedType.min_amount}
                    max={selectedType.max_amount}
                    step={500}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>PKR {selectedType.min_amount?.toLocaleString()}</span>
                    <span>PKR {selectedType.max_amount?.toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-xl p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loan Amount</span>
                    <span className="font-medium">PKR {loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interest ({selectedType.interest_rate}%)</span>
                    <span className="font-medium">PKR {interestAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tenure</span>
                    <span className="font-medium">{selectedType.tenure_days} days</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total Payable</span>
                    <span className="font-bold text-primary">PKR {totalPayable.toLocaleString()}</span>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => applyLoanMutation.mutate()}
                  disabled={applyLoanMutation.isPending || !user}
                >
                  {applyLoanMutation.isPending ? 'Submitting...' : 'Apply for Loan'}
                </Button>

                {!user && (
                  <p className="text-center text-sm text-muted-foreground">
                    Please login to apply for a loan
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Loan History */}
          {userLoans.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-semibold mb-4">Loan History</h2>
              <div className="space-y-3">
                {userLoans.map((loan: any) => (
                  <Card key={loan.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Banknote className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{loan.loan_types?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Applied: {new Date(loan.applied_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">PKR {loan.amount?.toLocaleString()}</p>
                        <Badge className={getStatusColor(loan.status)}>
                          {loan.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Quick Approval</h3>
                <p className="text-sm text-muted-foreground">Get approved in minutes</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Low Interest</h3>
                <p className="text-sm text-muted-foreground">Starting from 5% only</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Shield className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">No Hidden Fees</h3>
                <p className="text-sm text-muted-foreground">Transparent pricing</p>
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

export default LoansPage;
