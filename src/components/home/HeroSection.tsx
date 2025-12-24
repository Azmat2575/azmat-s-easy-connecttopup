import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowRight, Smartphone, Zap, Shield, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const networks = [
  { id: "jazz", name: "Jazz", prefix: ["030", "031"], color: "bg-network-jazz" },
  { id: "zong", name: "Zong", prefix: ["031"], color: "bg-network-zong" },
  { id: "telenor", name: "Telenor", prefix: ["034"], color: "bg-network-telenor" },
  { id: "ufone", name: "Ufone", prefix: ["033"], color: "bg-network-ufone" },
];

const stats = [
  { value: "10M+", label: "Transactions" },
  { value: "99.9%", label: "Uptime" },
  { value: "50K+", label: "Happy Users" },
  { value: "24/7", label: "Support" },
];

export function HeroSection() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [detectedNetwork, setDetectedNetwork] = useState<string | null>(null);

  const detectNetwork = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    if (cleaned.length >= 3) {
      const prefix = cleaned.substring(0, 3);
      if (prefix === "030" || prefix === "031") {
        setDetectedNetwork("jazz");
      } else if (prefix === "031") {
        setDetectedNetwork("zong");
      } else if (prefix === "034") {
        setDetectedNetwork("telenor");
      } else if (prefix === "033") {
        setDetectedNetwork("ufone");
      } else {
        setDetectedNetwork(null);
      }
    } else {
      setDetectedNetwork(null);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    detectNetwork(value);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              Instant Mobile Recharge
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Recharge Pakistan <br />
              <span className="text-gradient">From Anywhere</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg">
              Send mobile recharge and money to Pakistan instantly. 
              Support for Jazz, Zong, Telenor & Ufone with live exchange rates.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4 text-success" />
                Secure Payments
              </div>
              <div className="flex items-center gap-1">
                <Globe className="h-4 w-4 text-primary" />
                Worldwide Access
              </div>
              <div className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-warning" />
                Instant Delivery
              </div>
            </div>
          </div>

          {/* Recharge Card */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Card variant="elevated" className="p-6 lg:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">Quick Recharge</h2>
                <p className="text-sm text-muted-foreground">
                  Enter phone number to get started
                </p>
              </div>

              {/* Phone Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Mobile Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <span className="text-lg">🇵🇰</span>
                    <span className="text-sm text-muted-foreground">+92</span>
                  </div>
                  <Input
                    type="tel"
                    placeholder="3XX XXXXXXX"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className="pl-20 h-12 text-lg"
                  />
                  {detectedNetwork && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium text-primary-foreground",
                        networks.find(n => n.id === detectedNetwork)?.color
                      )}>
                        {networks.find(n => n.id === detectedNetwork)?.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Network Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Network</label>
                <div className="grid grid-cols-4 gap-2">
                  {networks.map((network) => (
                    <button
                      key={network.id}
                      onClick={() => setDetectedNetwork(network.id)}
                      className={cn(
                        "p-3 rounded-lg border-2 text-center transition-all duration-200",
                        detectedNetwork === network.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full mx-auto mb-1",
                        network.color
                      )} />
                      <span className="text-xs font-medium">{network.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Amount (PKR)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[100, 200, 500, 1000].map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      className="h-12 text-base font-semibold"
                    >
                      {amount}
                    </Button>
                  ))}
                </div>
              </div>

              <Button variant="hero" size="xl" className="w-full">
                Continue to Pay
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By continuing, you agree to our Terms of Service
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
