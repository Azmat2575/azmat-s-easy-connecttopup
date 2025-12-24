import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { 
  Wallet, 
  Plus, 
  Smartphone, 
  Building2, 
  Loader2,
  CheckCircle2,
  Copy,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWallet, useInitiatePayment } from "@/hooks/useWallet";
import { toast } from "sonner";

const paymentMethods = [
  { 
    id: "easypaisa", 
    name: "Easypaisa", 
    icon: Smartphone, 
    color: "bg-success",
    fee: "1.5%",
    desc: "Instant mobile wallet"
  },
  { 
    id: "jazzcash", 
    name: "JazzCash", 
    icon: Smartphone, 
    color: "bg-network-jazz",
    fee: "1.5%",
    desc: "Instant mobile wallet"
  },
  { 
    id: "bank_transfer", 
    name: "Bank Transfer", 
    icon: Building2, 
    color: "bg-primary",
    fee: "1%",
    desc: "1-2 business days"
  },
];

const quickAmounts = [500, 1000, 2000, 5000, 10000];

interface WalletTopupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WalletTopupDialog({ open, onOpenChange }: WalletTopupDialogProps) {
  const { wallet } = useWallet();
  const initiatePayment = useInitiatePayment();
  
  const [step, setStep] = useState<'amount' | 'method' | 'instructions'>('amount');
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [paymentResult, setPaymentResult] = useState<any>(null);

  const selectedMethodData = paymentMethods.find(m => m.id === selectedMethod);
  const numAmount = parseFloat(amount) || 0;
  const fee = selectedMethodData?.id === 'bank_transfer' ? numAmount * 0.01 : numAmount * 0.015;
  const netAmount = numAmount - fee;

  const handleInitiatePayment = async () => {
    if (!selectedMethod || numAmount < 100) {
      toast.error("Please select payment method and enter valid amount (min PKR 100)");
      return;
    }

    try {
      const result = await initiatePayment.mutateAsync({
        amount: numAmount,
        payment_method: selectedMethod
      });

      if (result.success) {
        setPaymentResult(result);
        setStep('instructions');
        toast.success("Payment initiated successfully");
      } else {
        toast.error(result.error || "Payment initiation failed");
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error("Failed to initiate payment");
    }
  };

  const copyReference = () => {
    if (paymentResult?.gateway_reference) {
      navigator.clipboard.writeText(paymentResult.gateway_reference);
      toast.success("Reference copied to clipboard");
    }
  };

  const resetDialog = () => {
    setStep('amount');
    setAmount("");
    setSelectedMethod(null);
    setPaymentResult(null);
  };

  const handleClose = () => {
    resetDialog();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            {step === 'amount' && "Top Up Wallet"}
            {step === 'method' && "Select Payment Method"}
            {step === 'instructions' && "Payment Instructions"}
          </DialogTitle>
          <DialogDescription>
            {step === 'amount' && "Add funds to your wallet for recharges and transfers"}
            {step === 'method' && "Choose how you want to pay"}
            {step === 'instructions' && "Follow these steps to complete your payment"}
          </DialogDescription>
        </DialogHeader>

        {step === 'amount' && (
          <div className="space-y-4">
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Current Balance</p>
              <p className="text-2xl font-bold">PKR {(wallet?.balance || 0).toLocaleString()}</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Amount (PKR)</label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg"
                min={100}
              />
              <p className="text-xs text-muted-foreground">Minimum: PKR 100</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((amt) => (
                <Button
                  key={amt}
                  variant={amount === String(amt) ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAmount(String(amt))}
                >
                  {amt.toLocaleString()}
                </Button>
              ))}
            </div>

            <Button
              className="w-full"
              disabled={numAmount < 100}
              onClick={() => setStep('method')}
            >
              Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}

        {step === 'method' && (
          <div className="space-y-4">
            <div className="p-3 bg-secondary/50 rounded-lg flex justify-between">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-semibold">PKR {numAmount.toLocaleString()}</span>
            </div>

            <div className="space-y-2">
              {paymentMethods.map((method) => {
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
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", method.color)}>
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{method.name}</div>
                      <div className="text-xs text-muted-foreground">{method.desc}</div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Fee: {method.fee}
                    </Badge>
                  </button>
                );
              })}
            </div>

            {selectedMethod && (
              <div className="p-3 bg-secondary/50 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount</span>
                  <span>PKR {numAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fee</span>
                  <span>PKR {fee.toFixed(0)}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>You'll receive</span>
                  <span className="text-primary">PKR {netAmount.toFixed(0)}</span>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep('amount')} className="flex-1">
                Back
              </Button>
              <Button
                className="flex-1"
                disabled={!selectedMethod || initiatePayment.isPending}
                onClick={handleInitiatePayment}
              >
                {initiatePayment.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Pay Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {step === 'instructions' && paymentResult && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Payment Initiated</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Follow the instructions below
              </p>
            </div>

            <Card className="p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Reference</span>
                <div className="flex items-center gap-2">
                  <code className="text-sm font-mono bg-secondary px-2 py-1 rounded">
                    {paymentResult.gateway_reference}
                  </code>
                  <Button size="icon" variant="ghost" onClick={copyReference}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="font-semibold">PKR {paymentResult.amount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Method</span>
                <Badge>{selectedMethodData?.name}</Badge>
              </div>
            </Card>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <h4 className="font-medium mb-2">Instructions:</h4>
              <p className="text-sm text-muted-foreground">
                {paymentResult.instructions}
              </p>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Your balance will be updated automatically once payment is confirmed.
            </p>

            <Button className="w-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
