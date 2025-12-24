import { useState } from "react";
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
  TrendingUp
} from "lucide-react";

const deliveryMethods = [
  { id: "easypaisa", name: "Easypaisa", icon: Smartphone, color: "bg-success" },
  { id: "jazzcash", name: "JazzCash", icon: Wallet, color: "bg-network-jazz" },
  { id: "bank", name: "Bank Transfer", icon: Building2, color: "bg-primary" },
];

const features = [
  { icon: Clock, title: "Instant Delivery", desc: "Money reaches in minutes" },
  { icon: TrendingUp, title: "Best Rates", desc: "Live exchange rates" },
  { icon: Shield, title: "100% Secure", desc: "Bank-grade security" },
];

export function MoneyTransferSection() {
  const [amount, setAmount] = useState("1000");
  const [selectedMethod, setSelectedMethod] = useState("easypaisa");
  
  // Mock exchange rate
  const exchangeRate = 75.50;
  const pkrAmount = (parseFloat(amount) || 0) * exchangeRate;

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-20 right-40 h-96 w-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Content */}
          <div className="space-y-6">
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              <TrendingUp className="h-3 w-3 mr-1" />
              Live Exchange Rates
            </Badge>
            
            <h2 className="text-3xl lg:text-4xl font-bold">
              Send Money to Pakistan <br />
              <span className="text-gradient">From Saudi Arabia</span>
            </h2>
            
            <p className="text-lg text-muted-foreground">
              Transfer SAR to PKR instantly. Receive via Easypaisa, JazzCash, 
              or direct bank transfer. Best exchange rates guaranteed.
            </p>

            {/* Features Grid */}
            <div className="grid gap-4 sm:grid-cols-3 pt-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Payment Methods */}
            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-3">Supported in Saudi Arabia:</p>
              <div className="flex flex-wrap gap-3">
                {["STC Pay", "Mada Card", "Apple Pay", "Bank Transfer"].map((method) => (
                  <div
                    key={method}
                    className="px-3 py-2 bg-secondary rounded-lg text-sm font-medium"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transfer Calculator */}
          <Card variant="elevated" className="p-6 lg:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Send Money</h3>
              <Badge variant="secondary" className="font-mono">
                1 SAR = {exchangeRate.toFixed(2)} PKR
              </Badge>
            </div>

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
            <div className="flex justify-center">
              <div className="p-2 rounded-full bg-secondary">
                <ArrowLeftRight className="h-5 w-5 text-muted-foreground" />
              </div>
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
            <div className="space-y-2">
              <label className="text-sm font-medium">Delivery Method</label>
              <div className="grid grid-cols-3 gap-2">
                {deliveryMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        selectedMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg ${method.color} flex items-center justify-center mx-auto mb-2`}>
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <span className="text-xs font-medium">{method.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="p-4 bg-secondary/50 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transfer Fee</span>
                <span className="font-medium text-success">FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Time</span>
                <span className="font-medium">Instant</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="font-medium">Total to Pay</span>
                <span className="font-bold text-primary">SAR {parseFloat(amount || "0").toFixed(2)}</span>
              </div>
            </div>

            <Button variant="hero" size="xl" className="w-full">
              Send Money Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              🔒 Bank-grade encryption • Licensed money transfer service
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
