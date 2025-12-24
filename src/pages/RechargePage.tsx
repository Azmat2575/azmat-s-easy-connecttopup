import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowRight, 
  Search, 
  Wifi, 
  Phone, 
  MessageSquare,
  Check,
  Clock,
  Star,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNetworks, usePackages } from "@/hooks/useNetworks";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const packageTypes = [
  { id: "all", label: "All" },
  { id: "data", label: "Data", icon: Wifi },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "sms", label: "SMS", icon: MessageSquare },
  { id: "hybrid", label: "Hybrid", icon: Star },
];

const networkColors: Record<string, string> = {
  JAZZ: "bg-network-jazz",
  ZONG: "bg-network-zong",
  TELENOR: "bg-network-telenor",
  UFONE: "bg-network-ufone",
};

const prefixToNetwork: Record<string, string> = {
  "030": "JAZZ",
  "031": "ZONG",
  "034": "TELENOR",
  "033": "UFONE",
};

export default function RechargePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { data: networks, isLoading: networksLoading } = useNetworks();
  const { data: packages, isLoading: packagesLoading } = usePackages();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const detectNetwork = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    if (cleaned.length >= 3) {
      const prefix = cleaned.substring(0, 3);
      return prefixToNetwork[prefix] || null;
    }
    return null;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    const detected = detectNetwork(value);
    if (detected) {
      const network = networks?.find(n => n.code === detected);
      if (network) setSelectedNetwork(network.id);
    }
  };

  const getSelectedNetworkCode = () => {
    if (!selectedNetwork || !networks) return null;
    return networks.find(n => n.id === selectedNetwork)?.code || null;
  };

  const filteredPackages = packages?.filter((pkg) => {
    const matchesNetwork = !selectedNetwork || pkg.network_id === selectedNetwork;
    const matchesType = selectedType === "all" || pkg.type === selectedType;
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesNetwork && matchesType && matchesSearch;
  }) || [];

  const calculatePrice = (basePrice: number, profitPercentage: number = 5) => {
    return basePrice + (basePrice * profitPercentage / 100);
  };

  const handleRecharge = async () => {
    if (!user) {
      toast.error("Please login to continue");
      navigate("/auth");
      return;
    }

    if (!phoneNumber || !selectedPackage) {
      toast.error("Please select a package and enter phone number");
      return;
    }

    const pkg = packages?.find(p => p.id === selectedPackage);
    const network = networks?.find(n => n.id === pkg?.network_id);
    
    if (!pkg || !network) {
      toast.error("Invalid package selected");
      return;
    }

    const finalPrice = calculatePrice(pkg.base_price, network.profit_percentage || 5);
    const profit = finalPrice - pkg.base_price;

    if ((wallet?.balance || 0) < finalPrice) {
      toast.error("Insufficient wallet balance. Please top up your wallet.");
      return;
    }

    setIsProcessing(true);

    try {
      // Create transaction
      const { data: transaction, error: txnError } = await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'recharge',
          amount: finalPrice,
          profit: profit,
          status: 'pending',
          currency: 'PKR'
        })
        .select()
        .single();

      if (txnError) throw txnError;

      // Create recharge record
      const { error: rechargeError } = await supabase
        .from('recharges')
        .insert({
          user_id: user.id,
          transaction_id: transaction.id,
          network_id: network.id,
          package_id: pkg.id,
          phone_number: phoneNumber,
          amount: finalPrice,
          profit: profit,
          status: 'pending'
        });

      if (rechargeError) throw rechargeError;

      // Update transaction status to completed (in real app, this would be after API call)
      await supabase
        .from('transactions')
        .update({ status: 'completed' })
        .eq('id', transaction.id);

      await supabase
        .from('recharges')
        .update({ status: 'completed' })
        .eq('transaction_id', transaction.id);

      toast.success(`Recharge of PKR ${finalPrice} successful!`);
      navigate("/history");
    } catch (error) {
      console.error('Recharge error:', error);
      toast.error("Recharge failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPkg = packages?.find(p => p.id === selectedPackage);
  const selectedNetworkData = networks?.find(n => n.id === selectedPkg?.network_id);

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
              <Card className="p-6 space-y-6 shadow-card">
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
                      Network detected: {networks?.find(n => n.id === selectedNetwork)?.name}
                    </div>
                  )}
                </div>

                {/* Network Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Or Select Network</label>
                  <div className="grid grid-cols-2 gap-2">
                    {networksLoading ? (
                      <div className="col-span-2 text-center py-4">
                        <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                      </div>
                    ) : networks?.map((network) => (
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
                        <div className={cn("w-6 h-6 rounded-full", networkColors[network.code] || "bg-muted")} />
                        <span className="text-sm font-medium">{network.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Package Summary */}
                {selectedPkg && (
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h3 className="font-semibold mb-2">{selectedPkg.name}</h3>
                    <div className="text-sm text-muted-foreground mb-2">
                      {selectedPkg.validity_days} day validity
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Price:</span>
                      <span className="text-xl font-bold text-primary">
                        PKR {calculatePrice(selectedPkg.base_price, selectedNetworkData?.profit_percentage || 5).toFixed(0)}
                      </span>
                    </div>
                  </div>
                )}

                <Button 
                  variant="default" 
                  className="w-full bg-gradient-primary hover:opacity-90" 
                  disabled={!phoneNumber || !selectedPackage || isProcessing}
                  onClick={handleRecharge}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Recharge Now
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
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
              {packagesLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredPackages.map((pkg) => {
                    const network = networks?.find(n => n.id === pkg.network_id);
                    const finalPrice = calculatePrice(pkg.base_price, network?.profit_percentage || 5);
                    
                    return (
                      <Card
                        key={pkg.id}
                        className={cn(
                          "p-4 relative cursor-pointer transition-all hover:shadow-lg",
                          selectedPackage === pkg.id && "ring-2 ring-primary border-primary"
                        )}
                        onClick={() => {
                          setSelectedPackage(pkg.id);
                          if (pkg.network_id) setSelectedNetwork(pkg.network_id);
                        }}
                      >
                        {pkg.category === 'popular' && (
                          <Badge className="absolute -top-2 right-4 bg-primary">
                            <Star className="h-3 w-3 mr-1" />
                            Popular
                          </Badge>
                        )}

                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold", 
                              networkColors[network?.code || ''] || "bg-muted"
                            )}>
                              {network?.code?.charAt(0) || 'N'}
                            </div>
                            <div>
                              <h3 className="font-semibold">{pkg.name}</h3>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {pkg.validity_days} {pkg.validity_days === 1 ? 'Day' : 'Days'}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-primary">PKR {finalPrice.toFixed(0)}</div>
                            {network?.profit_percentage && network.profit_percentage > 0 && (
                              <div className="text-xs text-muted-foreground line-through">
                                PKR {pkg.base_price}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 py-3 border-t text-center">
                          <div>
                            <Wifi className="h-4 w-4 mx-auto text-primary mb-1" />
                            <div className="text-sm font-medium">
                              {pkg.data_mb ? `${pkg.data_mb >= 1000 ? `${pkg.data_mb / 1000} GB` : `${pkg.data_mb} MB`}` : '-'}
                            </div>
                          </div>
                          <div>
                            <Phone className="h-4 w-4 mx-auto text-success mb-1" />
                            <div className="text-sm font-medium">{pkg.minutes || '-'}</div>
                          </div>
                          <div>
                            <MessageSquare className="h-4 w-4 mx-auto text-accent mb-1" />
                            <div className="text-sm font-medium">{pkg.sms_count || '-'}</div>
                          </div>
                        </div>

                        <Button 
                          variant={selectedPackage === pkg.id ? "default" : "outline"} 
                          size="sm" 
                          className="w-full mt-3"
                        >
                          {selectedPackage === pkg.id ? 'Selected' : 'Select Package'}
                        </Button>
                      </Card>
                    );
                  })}
                </div>
              )}

              {!packagesLoading && filteredPackages.length === 0 && (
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