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
  Smartphone,
  ChevronDown,
  Star
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useCountries } from "@/hooks/useCountries";
import { InternationalPhoneInput } from "@/components/country/InternationalPhoneInput";
import type { Country } from "@/components/country/CountrySelector";

const stats = [
  { icon: Zap, value: "3 sec", label: "Delivery Time" },
  { icon: Globe, value: "150+", label: "Countries" },
  { icon: Shield, value: "99.9%", label: "Success Rate" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const popularDestinations = [
  { code: "PK", name: "Pakistan", flag: "🇵🇰" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "BD", name: "Bangladesh", flag: "🇧🇩" },
  { code: "PH", name: "Philippines", flag: "🇵🇭" },
  { code: "NG", name: "Nigeria", flag: "🇳🇬" },
  { code: "EG", name: "Egypt", flag: "🇪🇬" },
];

export function QuickTopupSection() {
  const navigate = useNavigate();
  const { data: countries = [] } = useCountries();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  // Set default country to Pakistan on load
  useState(() => {
    const pakistan = countries.find(c => c.code === "PK");
    if (pakistan && !selectedCountry) {
      setSelectedCountry(pakistan);
    }
  });

  const handleStartTopup = () => {
    const countryParam = selectedCountry?.code || "PK";
    navigate(`/recharge?phone=${phoneNumber}&country=${countryParam}`);
  };

  const handleQuickSelect = (code: string) => {
    const country = countries.find(c => c.code === code);
    if (country) {
      setSelectedCountry(country);
    }
  };

  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(195,100%,25%)] via-[hsl(195,100%,25%)/0.95] to-[hsl(195,100%,30%)/0.8]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-[10%] w-64 h-64 rounded-full bg-yellow-400/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="container relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-white space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm border border-white/20">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span>99% of recharges arrive in 3 seconds</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]">
              The fastest way to send{" "}
              <span className="relative">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400">
                  mobile top-up
                </span>
              </span>{" "}
              worldwide
            </h1>

            <p className="text-lg md:text-xl text-white/80 max-w-lg">
              Send mobile recharge to family and friends instantly. Support for 700+ operators across 150+ countries with the best rates.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 lg:gap-6 py-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <Icon className="h-6 w-6 mx-auto mb-2 text-yellow-400" />
                    <div className="text-xl lg:text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Popular Destinations - Mobile Only */}
            <div className="lg:hidden">
              <p className="text-sm text-white/60 mb-3">Popular destinations</p>
              <div className="flex flex-wrap gap-2">
                {popularDestinations.map(dest => (
                  <button
                    key={dest.code}
                    onClick={() => handleQuickSelect(dest.code)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-sm transition-colors",
                      selectedCountry?.code === dest.code && "bg-white/20 border-white/40"
                    )}
                  >
                    <span>{dest.flag}</span>
                    <span>{dest.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Top-up Card */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Card className="bg-white/95 dark:bg-card/95 backdrop-blur-xl p-6 lg:p-8 shadow-2xl border-0 rounded-3xl">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold">Ready to send a top-up?</h2>
                  <p className="text-muted-foreground mt-1">
                    Enter the phone number to get started
                  </p>
                </div>

                <div className="space-y-4">
                  {/* International Phone Input */}
                  <InternationalPhoneInput
                    countries={countries}
                    selectedCountry={selectedCountry}
                    onCountryChange={setSelectedCountry}
                    phoneNumber={phoneNumber}
                    onPhoneChange={setPhoneNumber}
                    placeholder="Enter phone number"
                  />

                  <Button 
                    onClick={handleStartTopup}
                    size="lg"
                    className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] hover:from-[hsl(195,100%,30%)] hover:to-[hsl(195,100%,20%)] shadow-lg"
                  >
                    Start top-up
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>

                {/* Popular Countries Quick Select */}
                <div className="hidden lg:block">
                  <p className="text-xs text-center text-muted-foreground mb-3">
                    POPULAR DESTINATIONS
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {popularDestinations.map(dest => (
                      <button
                        key={dest.code}
                        onClick={() => handleQuickSelect(dest.code)}
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-all hover:border-primary/50",
                          selectedCountry?.code === dest.code 
                            ? "border-primary bg-primary/10 text-primary" 
                            : "border-border"
                        )}
                      >
                        <span>{dest.flag}</span>
                        <span>{dest.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="flex items-center justify-center gap-4 pt-2">
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Trusted by 1M+ users worldwide
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
