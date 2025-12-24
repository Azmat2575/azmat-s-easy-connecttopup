import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PackageFilters, type PackageFilterState } from "@/components/packages/PackageFilters";
import { 
  ArrowRight, 
  Search, 
  Wifi, 
  Phone, 
  MessageSquare,
  Check,
  Clock,
  Star,
  Loader2,
  Zap,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNetworks, usePackages } from "@/hooks/useNetworks";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const networkColors: Record<string, string> = {
  jazz: "bg-red-500",
  zong: "bg-green-500",
  telenor: "bg-blue-500",
  ufone: "bg-orange-500",
};

const prefixToNetwork: Record<string, string> = {
  "030": "jazz",
  "031": "zong",
  "034": "telenor",
  "033": "ufone",
};

export default function RechargePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { data: networks, isLoading: networksLoading } = useNetworks();
  const { data: packages, isLoading: packagesLoading } = usePackages();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [filters, setFilters] = useState<PackageFilterState>({
    priceRange: [0, 3000],
    dataRange: [0, 150000],
    validity: "all",
    network: "all",
    type: "all",
  });

  // Calculate max values for filters
  const maxPrice = useMemo(() => {
    if (!packages?.length) return 3000;
    return Math.max(...packages.map(p => p.base_price || 0)) + 100;
  }, [packages]);

  const maxData = useMemo(() => {
    if (!packages?.length) return 150000;
    return Math.max(...packages.map(p => p.data_mb || 0)) + 1000;
  }, [packages]);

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

  const filteredPackages = useMemo(() => {
    if (!packages) return [];

    return packages.filter((pkg) => {
      // Search filter
      const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Network filter (from quick select or filter panel)
      const effectiveNetwork = selectedNetwork || (filters.network !== "all" ? filters.network : null);
      const matchesNetwork = !effectiveNetwork || pkg.network_id === effectiveNetwork;
      
      // Type filter
      const matchesType = filters.type === "all" || pkg.type === filters.type;
      
      // Validity filter
      const matchesValidity = filters.validity === "all" || 
        pkg.validity_days?.toString() === filters.validity;
      
      // Price range filter
      const sellingPrice = pkg.base_price + (pkg.base_price * (pkg.profit_margin || 5) / 100);
      const matchesPrice = sellingPrice >= filters.priceRange[0] && 
        sellingPrice <= filters.priceRange[1];
      
      // Data range filter
      const matchesData = (pkg.data_mb || 0) >= filters.dataRange[0] && 
        (pkg.data_mb || 0) <= filters.dataRange[1];

      return matchesSearch && matchesNetwork && matchesType && matchesValidity && matchesPrice && matchesData;
    });
  }, [packages, searchQuery, selectedNetwork, filters]);

  const calculatePrice = (basePrice: number, profitMargin: number = 5) => {
    return basePrice + (basePrice * profitMargin / 100);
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

    const finalPrice = calculatePrice(pkg.base_price, pkg.profit_margin || 5);
    const profit = finalPrice - pkg.base_price;

    if ((wallet?.balance || 0) < finalPrice) {
      toast.error("Insufficient wallet balance. Please top up your wallet.");
      return;
    }

    setIsProcessing(true);

    try {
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

      await supabase
        .from('transactions')
        .update({ status: 'completed' })
        .eq('id', transaction.id);

      await supabase
        .from('recharges')
        .update({ status: 'completed' })
        .eq('transaction_id', transaction.id);

      toast.success(`Recharge of PKR ${finalPrice.toFixed(0)} successful!`);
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

  const formatData = (mb: number | null) => {
    if (!mb) return '-';
    if (mb >= 1000) return `${(mb / 1000).toFixed(0)} GB`;
    return `${mb} MB`;
  };

  // Stats
  const totalPackages = packages?.length || 0;
  const networkStats = networks?.map(n => ({
    ...n,
    count: packages?.filter(p => p.network_id === n.id).length || 0
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold">Live Package Engine</h1>
              <Badge variant="secondary" className="ml-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                {totalPackages} Packages
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Official packages from Jazz, Zong, Telenor & Ufone • Auto-synced daily
            </p>
          </div>

          {/* Network Filter Tabs */}
          <Tabs 
            value={selectedNetwork || "all"} 
            onValueChange={(val) => setSelectedNetwork(val === "all" ? null : val)}
            className="mb-6"
          >
            <TabsList className="w-full flex flex-wrap h-auto gap-2 bg-muted/50 p-2">
              <TabsTrigger 
                value="all" 
                className="flex-1 min-w-[80px] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                All Networks
                <Badge variant="secondary" className="ml-2 text-xs">
                  {totalPackages}
                </Badge>
              </TabsTrigger>
              {networkStats?.map((network) => (
                <TabsTrigger 
                  key={network.id} 
                  value={network.id}
                  className="flex-1 min-w-[80px] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <div className={cn("w-4 h-4 rounded-full mr-2", networkColors[network.code])} />
                  {network.name}
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {network.count}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Phone Input & Selection */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="p-6 space-y-6 shadow-card">
                <h2 className="font-semibold">Enter Phone Number</h2>
                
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
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <Check className="h-4 w-4" />
                      Network detected: {networks?.find(n => n.id === selectedNetwork)?.name}
                    </div>
                  )}
                </div>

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
                        onClick={() => setSelectedNetwork(selectedNetwork === network.id ? null : network.id)}
                        className={cn(
                          "p-3 rounded-lg border-2 flex items-center gap-2 transition-all",
                          selectedNetwork === network.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className={cn("w-6 h-6 rounded-full", networkColors[network.code])} />
                        <span className="text-sm font-medium">{network.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedPkg && (
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={networkColors[selectedNetworkData?.code || '']}>
                        {selectedNetworkData?.name}
                      </Badge>
                      <Badge variant="outline">{selectedPkg.type}</Badge>
                    </div>
                    <h3 className="font-semibold mb-2">{selectedPkg.name}</h3>
                    <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Wifi className="h-3 w-3" />
                        {formatData(selectedPkg.data_mb)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {selectedPkg.minutes || '-'}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" />
                        {selectedPkg.sms_count || '-'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <Clock className="h-3 w-3" />
                      {selectedPkg.validity_days} day validity
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm">Total Price:</span>
                      <span className="text-xl font-bold text-primary">
                        PKR {calculatePrice(selectedPkg.base_price, selectedPkg.profit_margin || 5).toFixed(0)}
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
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search packages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Smart Filters */}
              {networks && (
                <PackageFilters
                  onFiltersChange={setFilters}
                  networks={networks}
                  maxPrice={maxPrice}
                  maxData={maxData}
                />
              )}

              {/* Results Count */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredPackages.length} of {totalPackages} packages
                </p>
                {selectedNetwork && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedNetwork(null)}
                    className="text-xs"
                  >
                    Clear network filter
                  </Button>
                )}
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
                    const finalPrice = calculatePrice(pkg.base_price, pkg.profit_margin || 5);
                    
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
                              "w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold", 
                              networkColors[network?.code || '']
                            )}>
                              {network?.name?.charAt(0) || 'N'}
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm">{pkg.name}</h3>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {pkg.validity_days} {pkg.validity_days === 1 ? 'Day' : 'Days'}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-primary">PKR {finalPrice.toFixed(0)}</div>
                            {pkg.official_price && pkg.official_price !== pkg.base_price && (
                              <div className="text-xs text-muted-foreground line-through">
                                PKR {pkg.official_price}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 py-3 border-t text-center">
                          <div>
                            <Wifi className="h-4 w-4 mx-auto text-primary mb-1" />
                            <div className="text-sm font-medium">{formatData(pkg.data_mb)}</div>
                          </div>
                          <div>
                            <Phone className="h-4 w-4 mx-auto text-green-500 mb-1" />
                            <div className="text-sm font-medium">{pkg.minutes || '-'}</div>
                          </div>
                          <div>
                            <MessageSquare className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                            <div className="text-sm font-medium">{pkg.sms_count || '-'}</div>
                          </div>
                        </div>

                        <Button 
                          variant={selectedPackage === pkg.id ? "default" : "outline"} 
                          size="sm" 
                          className="w-full mt-3"
                        >
                          {selectedPackage === pkg.id ? 'Selected' : 'Recharge Now'}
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
      <MobileBottomNav />
    </div>
  );
}
