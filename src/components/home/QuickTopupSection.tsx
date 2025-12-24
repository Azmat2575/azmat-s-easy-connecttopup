import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  Search, 
  ArrowRight, 
  Zap, 
  Clock, 
  Shield, 
  Globe,
  Smartphone
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const stats = [
  { icon: Zap, value: "3 sec", label: "Delivery Time" },
  { icon: Globe, value: "150+", label: "Countries" },
  { icon: Shield, value: "99.9%", label: "Success Rate" },
  { icon: Clock, value: "24/7", label: "Support" },
];

export function QuickTopupSection() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleStartTopup = () => {
    navigate(`/recharge?phone=${phoneNumber}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[hsl(195,100%,35%)] via-[hsl(195,100%,30%)] to-[hsl(195,100%,25%)] py-20 lg:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span>99% of recharges arrive in 3 seconds</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              The fastest way to send{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                mobile top-up
              </span>{" "}
              worldwide
            </h1>

            <p className="text-lg text-white/80 max-w-lg">
              Send mobile recharge to family and friends instantly. Support for 700+ operators across 150+ countries.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <Icon className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
                    <div className="text-xl font-bold">{stat.value}</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Top-up Card */}
          <Card className="bg-white/95 backdrop-blur-lg p-6 lg:p-8 shadow-2xl border-0">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-xl font-bold">Ready to send a top-up?</h2>
                <p className="text-sm text-muted-foreground">Enter the phone number to get started</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-12 h-14 text-lg rounded-xl border-2 focus:border-[hsl(195,100%,35%)]"
                  />
                </div>

                <Button 
                  onClick={handleStartTopup}
                  className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] hover:from-[hsl(195,100%,30%)] hover:to-[hsl(195,100%,20%)]"
                >
                  Start top-up
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                TRUSTED BY OVER 1 MILLION USERS GLOBALLY
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
