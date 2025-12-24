import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  ArrowLeftRight,
  Building2,
  Smartphone,
  Wallet,
  Shield,
  Clock,
  User,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useExchangeRates } from "@/hooks/useAdminData";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const deliveryMethods = [
  { id: "easypaisa", name: "Easypaisa", icon: Smartphone, color: "bg-success", desc: "Instant mobile wallet" },
  { id: "jazzcash", name: "JazzCash", icon: Wallet, color: "bg-network-jazz", desc: "Instant mobile wallet" },
  { id: "bank", name: "Bank Transfer", icon: Building2, color: "bg-primary", desc: "1-2 business days" },
];

const popularBanks = [
  "HBL", "UBL", "MCB", "Allied Bank", "Meezan Bank", "Bank Alfalah"
];

const steps = [
  { step: 1, title: "Enter Amount", desc: "How much to send" },
  { step: 2, title: "Recipient", desc: "Who receives it" },
  { step: 3, title: "Review", desc: "Confirm details" },
  { step: 4, title: "Pay", desc: "Complete transfer" },
];

export default function TransferPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { data: exchangeRates } = useExchangeRates();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [amount, setAmount] = useState("1000");
  const [selectedMethod, setSelectedMethod] = useState("easypaisa");
  const [recipientName, setRecipientName] = useState("");
  const [recipientAccount, setRecipientAccount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Get SAR to PKR rate
  const sarToPkr = exchangeRates?.find(r => r.from_currency === 'SAR' && r.to_currency === 'PKR');
  const exchangeRate = sarToPkr ? sarToPkr.rate * (1 + (sarToPkr.admin_margin || 0) / 100) : 75.50;
  const baseRate = sarToPkr?.rate || 75.50;
  
  const pkrAmount = (parseFloat(amount) || 0) * exchangeRate;
  const fee = parseFloat(amount) >= 1000 ? 0 : 10;

  const handleTransfer = async () => {
    if (!user) {
      toast.error("Please login to continue");
      navigate("/auth");
      return;
    }

    if (!recipientName || !recipientAccount) {
      toast.error("Please fill in all recipient details");
      return;
    }

    const sarAmount = parseFloat(amount) + fee;
    
    // Check wallet balance (assuming wallet is in PKR, need to convert)
    // For now, we'll proceed with the transfer

    setIsProcessing(true);

    try {
      // Create transaction
      const { data: transaction, error: txnError } = await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'transfer',
          amount: sarAmount,
          fee: fee,
          profit: (sarToPkr?.admin_margin || 1) * parseFloat(amount) / 100,
          status: 'pending',
          currency: 'SAR'
        })
        .select()
        .single();

      if (txnError) throw txnError;

      // Create transfer record
      const { error: transferError } = await supabase
        .from('money_transfers')
        .insert({
          sender_id: user.id,
          transaction_id: transaction.id,
          sender_amount: parseFloat(amount),
          sender_currency: 'SAR',
          receiver_amount: pkrAmount,
          receiver_currency: 'PKR',
          receiver_name: recipientName,
          receiver_phone: recipientAccount,
          receiver_method: selectedMethod,
          receiver_account: selectedMethod === 'bank' ? recipientAccount : null,
          exchange_rate: exchangeRate,
          fee: fee,
          status: 'pending'
        });

      if (transferError) throw transferError;

      // Update transaction status to completed
      await supabase
        .from('transactions')
        .update({ status: 'completed' })
        .eq('id', transaction.id);

      await supabase
        .from('money_transfers')
        .update({ status: 'completed' })
        .eq('transaction_id', transaction.id);

      toast.success(`Transfer of SAR ${amount} successful! Recipient will receive PKR ${pkrAmount.toLocaleString()}`);
      navigate("/history");
    } catch (error) {
      console.error('Transfer error:', error);
      toast.error("Transfer failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container max-w-4xl">
          {/* Page Header */}
          <div className="mb-8 text-center">
            <Badge variant="outline" className="mb-4 bg-success/10 text-success border-success/20">
              🇸🇦 → 🇵🇰 Money Transfer
            </Badge>
            <h1 className="text-3xl font-bold mb-2">Send Money to Pakistan</h1>
            <p className="text-muted-foreground">
              Fast, secure transfers with the best exchange rates
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-between mb-8 relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
            {steps.map((s) => (
              <div key={s.step} className="relative z-10 flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors",
                  currentStep >= s.step
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                )}>
                  {currentStep > s.step ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    s.step
                  )}
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium">{s.title}</div>
                  <div className="text-xs text-muted-foreground hidden sm:block">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Main Form */}
            <div className="lg:col-span-3">
              <Card className="p-6 space-y-6 shadow-card">
                {currentStep === 1 && (
                  <>
                    <h2 className="text-xl font-semibold">How much do you want to send?</h2>
                    
                    {/* From Amount */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">You Send</label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                          <span className="text-lg">🇸🇦</span>
                          <span className="text-sm font-medium">SAR</span>
                        </div>
                        <Input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="pl-20 h-14 text-xl font-semibold text-right pr-4"
                        />
                      </div>
                    </div>

                    {/* Exchange Indicator */}
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-px bg-border" />
                      <div className="p-2 rounded-full bg-secondary">
                        <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Rate: </span>
                        <span className="font-medium">1 SAR = {exchangeRate.toFixed(2)} PKR</span>
                        {sarToPkr && (
                          <span className="text-xs text-success ml-2">
                            (Market: {baseRate.toFixed(2)})
                          </span>
                        )}
                      </div>
                      <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* To Amount */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Recipient Gets</label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                          <span className="text-lg">🇵🇰</span>
                          <span className="text-sm font-medium">PKR</span>
                        </div>
                        <div className="h-14 flex items-center justify-end pr-4 bg-secondary rounded-lg text-xl font-semibold">
                          {pkrAmount.toLocaleString("en-PK", { maximumFractionDigits: 0 })}
                        </div>
                      </div>
                    </div>

                    {/* Delivery Method */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Delivery Method</label>
                      <div className="space-y-2">
                        {deliveryMethods.map((method) => {
                          const Icon = method.icon;
                          return (
                            <button
                              key={method.id}
                              onClick={() => setSelectedMethod(method.id)}
                              className={cn(
                                "w-full p-4 rounded-lg border-2 flex items-center gap-4 transition-all text-left",
                                selectedMethod === method.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              )}
                            >
                              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", method.color)}>
                                <Icon className="h-6 w-6 text-primary-foreground" />
                              </div>
                              <div className="flex-1">
                                <div className="font-semibold">{method.name}</div>
                                <div className="text-sm text-muted-foreground">{method.desc}</div>
                              </div>
                              <div className={cn(
                                "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                                selectedMethod === method.id
                                  ? "border-primary bg-primary"
                                  : "border-muted-foreground"
                              )}>
                                {selectedMethod === method.id && (
                                  <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {currentStep === 2 && (
                  <>
                    <h2 className="text-xl font-semibold">Recipient Details</h2>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name (as per ID)</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Enter recipient's full name"
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          {selectedMethod === "bank" ? "Bank Account / IBAN" : "Mobile Number"}
                        </label>
                        <div className="relative">
                          {selectedMethod === "bank" ? (
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          )}
                          <Input
                            placeholder={selectedMethod === "bank" ? "Enter IBAN or account number" : "03XX XXXXXXX"}
                            value={recipientAccount}
                            onChange={(e) => setRecipientAccount(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      {selectedMethod === "bank" && (
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Select Bank</label>
                          <div className="grid grid-cols-3 gap-2">
                            {popularBanks.map((bank) => (
                              <Button key={bank} variant="outline" size="sm">
                                {bank}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {currentStep === 3 && (
                  <>
                    <h2 className="text-xl font-semibold">Review & Confirm</h2>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">You Send</span>
                          <span className="font-semibold">SAR {parseFloat(amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Exchange Rate</span>
                          <span className="font-medium">1 SAR = {exchangeRate.toFixed(2)} PKR</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Transfer Fee</span>
                          <span className={cn("font-medium", fee === 0 ? "text-success" : "")}>
                            {fee === 0 ? "FREE" : `SAR ${fee}`}
                          </span>
                        </div>
                        <div className="pt-3 border-t flex justify-between">
                          <span className="font-medium">Recipient Gets</span>
                          <span className="text-xl font-bold text-primary">
                            PKR {pkrAmount.toLocaleString("en-PK", { maximumFractionDigits: 0 })}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Recipient</span>
                          <span className="font-medium">{recipientName || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Account</span>
                          <span className="font-medium">{recipientAccount || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Method</span>
                          <span className="font-medium">
                            {deliveryMethods.find(m => m.id === selectedMethod)?.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-4 pt-4">
                  {currentStep > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    className="flex-1 bg-gradient-primary hover:opacity-90"
                    onClick={() => {
                      if (currentStep === 3) {
                        handleTransfer();
                      } else {
                        setCurrentStep(Math.min(currentStep + 1, 3));
                      }
                    }}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        {currentStep === 3 ? "Confirm & Pay" : "Continue"}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-2">
              <Card className="p-6 sticky top-24 shadow-card">
                <h3 className="font-semibold mb-4">Transfer Summary</h3>
                
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                    <span className="text-2xl">🇸🇦</span>
                    <div>
                      <div className="text-muted-foreground">You send</div>
                      <div className="font-semibold">SAR {parseFloat(amount || "0").toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                    <span className="text-2xl">🇵🇰</span>
                    <div>
                      <div className="text-muted-foreground">They receive</div>
                      <div className="font-semibold text-success">
                        PKR {pkrAmount.toLocaleString("en-PK", { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Shield className="h-4 w-4 text-success" />
                    Secure & encrypted
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    Instant delivery
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}