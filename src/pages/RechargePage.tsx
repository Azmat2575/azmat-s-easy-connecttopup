import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowRight, 
  Search, 
  Wifi, 
  Phone, 
  MessageSquare,
  Check,
  Clock,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

const networks = [
  { id: "jazz", name: "Jazz", color: "bg-network-jazz", prefix: ["030", "031"] },
  { id: "zong", name: "Zong", color: "bg-network-zong", prefix: ["031"] },
  { id: "telenor", name: "Telenor", color: "bg-network-telenor", prefix: ["034"] },
  { id: "ufone", name: "Ufone", color: "bg-network-ufone", prefix: ["033"] },
];

const packageTypes = [
  { id: "all", label: "All" },
  { id: "data", label: "Data", icon: Wifi },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "sms", label: "SMS", icon: MessageSquare },
  { id: "hybrid", label: "Hybrid", icon: Star },
];

const allPackages = [
  { id: 1, name: "Daily Light", type: "hybrid", network: "jazz", price: 25, data: "500 MB", minutes: "50", sms: "50", validity: "1 Day", popular: false },
  { id: 2, name: "Weekly Mega", type: "hybrid", network: "jazz", price: 150, data: "5 GB", minutes: "500", sms: "500", validity: "7 Days", popular: true },
  { id: 3, name: "Monthly Supreme", type: "hybrid", network: "jazz", price: 500, data: "20 GB", minutes: "2000", sms: "2000", validity: "30 Days", popular: true },
  { id: 4, name: "Data Only", type: "data", network: "zong", price: 100, data: "3 GB", minutes: "-", sms: "-", validity: "7 Days", popular: false },
  { id: 5, name: "Call King", type: "calls", network: "telenor", price: 80, data: "-", minutes: "500", sms: "100", validity: "7 Days", popular: false },
  { id: 6, name: "SMS Pack", type: "sms", network: "ufone", price: 30, data: "-", minutes: "-", sms: "1000", validity: "7 Days", popular: false },
  { id: 7, name: "Super Combo", type: "hybrid", network: "zong", price: 350, data: "10 GB", minutes: "1000", sms: "1000", validity: "30 Days", popular: true },
  { id: 8, name: "Night Data", type: "data", network: "telenor", price: 50, data: "5 GB", minutes: "-", sms: "-", validity: "7 Days (Night)", popular: false },
];

const networkColors: Record<string, string> = {
  jazz: "bg-network-jazz",
  zong: "bg-network-zong",
  telenor: "bg-network-telenor",
  ufone: "bg-network-ufone",
};

export default function RechargePage() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const detectNetwork = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    if (cleaned.length >= 3) {
      const prefix = cleaned.substring(0, 3);
      if (prefix === "030") return "jazz";
      if (prefix === "031") return "zong";
      if (prefix === "034") return "telenor";
      if (prefix === "033") return "ufone";
    }
    return null;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    const detected = detectNetwork(value);
    if (detected) setSelectedNetwork(detected);
  };

  const filteredPackages = allPackages.filter((pkg) => {
    const matchesNetwork = !selectedNetwork || pkg.network === selectedNetwork;
    const matchesType = selectedType === "all" || pkg.type === selectedType;
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesNetwork && matchesType && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Mobile Recharge</h1>
            <p className="text-muted-foreground">
              Instantly recharge any Pakistan mobile number
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Phone Input & Network Selection */}
            <div className="lg:col-span-1 space-y-6">
              <Card variant="elevated" className="p-6 space-y-6">
                <h2 className="font-semibold">Enter Phone Number</h2>
                
                {/* Phone Input */}
                <div className="space-y-2">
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
                      className="pl-20 h-12"
                    />
                  </div>
                  {selectedNetwork && (
                    <div className="flex items-center gap-2 text-sm text-success">
                      <Check className="h-4 w-4" />
                      Network detected: {networks.find(n => n.id === selectedNetwork)?.name}
                    </div>
                  )}
                </div>

                {/* Network Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Or Select Network</label>
                  <div className="grid grid-cols-2 gap-2">
                    {networks.map((network) => (
                      <button
                        key={network.id}
                        onClick={() => setSelectedNetwork(network.id)}
                        className={cn(
                          "p-3 rounded-lg border-2 flex items-center gap-2 transition-all",
                          selectedNetwork === network.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className={cn("w-6 h-6 rounded-full", network.color)} />
                        <span className="text-sm font-medium">{network.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Amounts */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Quick Amount (PKR)</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[50, 100, 200, 300, 500, 1000].map((amount) => (
                      <Button key={amount} variant="outline" size="sm">
                        {amount}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button variant="hero" className="w-full" disabled={!phoneNumber || !selectedNetwork}>
                  Continue
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Card>
            </div>

            {/* Right Column - Package Browser */}
            <div className="lg:col-span-2 space-y-6">
              {/* Search & Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search packages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Tabs value={selectedType} onValueChange={setSelectedType}>
                  <TabsList className="h-10">
                    {packageTypes.map((type) => (
                      <TabsTrigger key={type.id} value={type.id} className="text-xs">
                        {type.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Packages Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredPackages.map((pkg) => (
                  <Card
                    key={pkg.id}
                    variant="network"
                    className={cn(
                      "p-4 relative",
                      pkg.popular && "border-primary ring-1 ring-primary/20"
                    )}
                  >
                    {pkg.popular && (
                      <Badge className="absolute -top-2 right-4 bg-primary">
                        <Star className="h-3 w-3 mr-1" />
                        Popular
                      </Badge>
                    )}

                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold", networkColors[pkg.network])}>
                          {pkg.network.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold">{pkg.name}</h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {pkg.validity}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary">Rs. {pkg.price}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 border-t text-center">
                      <div>
                        <Wifi className="h-4 w-4 mx-auto text-primary mb-1" />
                        <div className="text-sm font-medium">{pkg.data}</div>
                      </div>
                      <div>
                        <Phone className="h-4 w-4 mx-auto text-success mb-1" />
                        <div className="text-sm font-medium">{pkg.minutes}</div>
                      </div>
                      <div>
                        <MessageSquare className="h-4 w-4 mx-auto text-accent mb-1" />
                        <div className="text-sm font-medium">{pkg.sms}</div>
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="w-full mt-3">
                      Select Package
                    </Button>
                  </Card>
                ))}
              </div>

              {filteredPackages.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No packages found matching your criteria
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
