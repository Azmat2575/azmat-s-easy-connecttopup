import { useState, useMemo } from "react";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NetworkSelector } from "@/components/packages/NetworkSelector";
import { PackageCard } from "@/components/packages/PackageCard";
import { FilterDropdowns } from "@/components/packages/FilterDropdowns";
import { CreatePackagePromo } from "@/components/packages/CreatePackagePromo";
import { RecentPackages } from "@/components/packages/RecentPackages";
import {
  ArrowLeft, 
  Search, 
  Loader2,
  Star,
  History,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNetworks, usePackages } from "@/hooks/useNetworks";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function RechargePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { data: networks, isLoading: networksLoading } = useNetworks();
  const { data: packages, isLoading: packagesLoading } = usePackages();

  const [activeTab, setActiveTab] = useState<"all" | "recent">("all");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  
  // Filters
  const [typeFilter, setTypeFilter] = useState("all");
  const [validityFilter, setValidityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("price-asc");

  const prefixToNetwork: Record<string, string> = {
    "030": "jazz",
    "031": "zong",
    "034": "telenor",
    "033": "ufone",
  };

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

    let filtered = packages.filter((pkg) => {
      const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesNetwork = !selectedNetwork || pkg.network_id === selectedNetwork;
      const matchesType = typeFilter === "all" || pkg.type === typeFilter;
      const matchesValidity = validityFilter === "all" || 
        pkg.validity_days?.toString() === validityFilter;

      return matchesSearch && matchesNetwork && matchesType && matchesValidity;
    });

    // Sorting
    filtered.sort((a, b) => {
      const priceA = a.base_price + (a.base_price * (a.profit_margin || 5) / 100);
      const priceB = b.base_price + (b.base_price * (b.profit_margin || 5) / 100);

      switch (sortBy) {
        case "price-desc":
          return priceB - priceA;
        case "data-desc":
          return (b.data_mb || 0) - (a.data_mb || 0);
        case "validity-desc":
          return (b.validity_days || 0) - (a.validity_days || 0);
        case "price-asc":
        default:
          return priceA - priceB;
      }
    });

    return filtered;
  }, [packages, searchQuery, selectedNetwork, typeFilter, validityFilter, sortBy]);

  const calculatePrice = (basePrice: number, profitMargin: number = 5) => {
    return basePrice + (basePrice * profitMargin / 100);
  };

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPackage(pkgId);
    setShowConfirmDialog(true);
  };

  const handleRecharge = async () => {
    if (!user) {
      toast.error("Please login to continue");
      navigate("/auth");
      return;
    }

    if (!phoneNumber) {
      toast.error("Please enter phone number");
      return;
    }

    if (!selectedPackage) {
      toast.error("Please select a package");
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

      toast.success(`Recharge of Rs. ${finalPrice.toFixed(0)} successful!`);
      setShowConfirmDialog(false);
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

  // Get badges for featured packages
  const getBadge = (pkg: typeof packages[0]) => {
    if (pkg.category === 'popular') return { text: "Best deal!", color: "bg-green-500" };
    if (pkg.data_mb && pkg.data_mb >= 50000) return { text: "New Pro Max Offer", color: "bg-orange-500" };
    if (pkg.official_price && pkg.official_price > pkg.base_price) {
      return { text: `Discount Rs.${(pkg.official_price - pkg.base_price).toFixed(0)}`, color: "bg-red-500" };
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Green Header */}
      <header className="bg-[hsl(142,70%,40%)] text-white sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          
          <h1 className="text-xl font-bold">Buy Package</h1>
          
          <button 
            onClick={() => setShowSearch(!showSearch)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Search className="h-6 w-6" />
          </button>
        </div>

        {/* Search Bar - Expandable */}
        {showSearch && (
          <div className="px-4 pb-4 animate-in slide-in-from-top">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                autoFocus
                placeholder="Search packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-white text-foreground"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white dark:bg-card">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "all" | "recent")}>
            <TabsList className="w-full h-12 bg-transparent p-0 rounded-none border-b">
              <TabsTrigger 
                value="all" 
                className={cn(
                  "flex-1 h-full rounded-none border-b-2 data-[state=active]:border-[hsl(142,70%,40%)] data-[state=active]:text-[hsl(142,70%,40%)]",
                  "data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground",
                  "data-[state=active]:shadow-none"
                )}
              >
                <Star className="h-4 w-4 mr-2" />
                All Packages
              </TabsTrigger>
              <TabsTrigger 
                value="recent"
                className={cn(
                  "flex-1 h-full rounded-none border-b-2 data-[state=active]:border-[hsl(142,70%,40%)] data-[state=active]:text-[hsl(142,70%,40%)]",
                  "data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground",
                  "data-[state=active]:shadow-none"
                )}
              >
                <History className="h-4 w-4 mr-2" />
                Recent Packages
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>
      
      <main className="flex-1 pb-24">
        {/* Network Selector */}
        <div className="bg-white dark:bg-card border-b px-4">
          {networksLoading ? (
            <div className="py-8 text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-[hsl(142,70%,40%)]" />
            </div>
          ) : (
            <NetworkSelector
              networks={networks || []}
              selected={selectedNetwork}
              onSelect={setSelectedNetwork}
            />
          )}
        </div>

        {/* Filter Dropdowns */}
        <div className="bg-white dark:bg-card px-4 border-b">
          <FilterDropdowns
            type={typeFilter}
            validity={validityFilter}
            sortBy={sortBy}
            onTypeChange={setTypeFilter}
            onValidityChange={setValidityFilter}
            onSortChange={setSortBy}
          />
        </div>

        {activeTab === "all" ? (
          <div>
            {/* Create Package Promo */}
            <div className="py-4">
              <CreatePackagePromo />
            </div>

            {/* Packages List */}
            {packagesLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-[hsl(142,70%,40%)]" />
              </div>
            ) : (
              <div className="px-4 space-y-4">
                {filteredPackages.map((pkg) => {
                  const network = networks?.find(n => n.id === pkg.network_id);
                  const finalPrice = calculatePrice(pkg.base_price, pkg.profit_margin || 5);
                  const badge = getBadge(pkg);
                  
                  return (
                    <PackageCard
                      key={pkg.id}
                      name={pkg.name}
                      price={finalPrice}
                      validityDays={pkg.validity_days || 1}
                      dataMb={pkg.data_mb}
                      minutes={pkg.minutes}
                      smsCount={pkg.sms_count}
                      description={pkg.description}
                      networkCode={network?.code || ""}
                      networkName={network?.name || ""}
                      packageCode={pkg.package_code}
                      badge={badge?.text}
                      badgeColor={badge?.color}
                      isSelected={selectedPackage === pkg.id}
                      onSelect={() => handleSelectPackage(pkg.id)}
                    />
                  );
                })}

                {!packagesLoading && filteredPackages.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No packages found matching your criteria</p>
                    <Button 
                      variant="link" 
                      onClick={() => {
                        setSelectedNetwork(null);
                        setTypeFilter("all");
                        setValidityFilter("all");
                        setSearchQuery("");
                      }}
                      className="text-[hsl(142,70%,40%)]"
                    >
                      Clear all filters
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="p-4">
            {/* Recent Packages Tab Content */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 p-4 rounded-xl mb-6">
              <div className="flex items-start gap-3">
                <Star className="h-10 w-10 text-amber-400 fill-amber-400" />
                <div>
                  <h3 className="font-bold text-foreground">Recommended Packages</h3>
                  <p className="text-sm text-muted-foreground">
                    Find the right package, <strong>save money</strong> & get <strong>more data</strong> & minutes for you and your friends
                  </p>
                </div>
                <Button 
                  onClick={() => setActiveTab("all")}
                  className="bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] rounded-full shrink-0"
                >
                  Try Now
                </Button>
              </div>
            </div>

            <h2 className="text-lg font-bold mb-4">Recent Packages</h2>
            
            <RecentPackages 
              onBuyAgain={(packageId, phoneNumber) => {
                setPhoneNumber(phoneNumber);
                handleSelectPackage(packageId);
              }}
            />
          </div>
        )}
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Recharge</DialogTitle>
          </DialogHeader>
          
          {selectedPkg && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center text-white text-sm font-bold">
                    {selectedNetworkData?.code?.toUpperCase().slice(0, 2)}
                  </div>
                  <span className="font-medium">{selectedNetworkData?.name}</span>
                </div>
                <h3 className="text-lg font-bold">{selectedPkg.name}</h3>
                <p className="text-2xl font-bold text-[hsl(142,70%,40%)] mt-2">
                  Rs. {calculatePrice(selectedPkg.base_price, selectedPkg.profit_margin || 5).toFixed(0)}
                </p>
                {selectedPkg.package_code && (
                  <div className="mt-3 flex items-center justify-between bg-background rounded-lg px-3 py-2">
                    <span className="text-xs text-muted-foreground">Dial to Subscribe:</span>
                    <code className="text-sm font-bold text-primary">{selectedPkg.package_code}</code>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">+92</span>
                  <Input
                    type="tel"
                    placeholder="3XX XXXXXXX"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className="pl-12"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowConfirmDialog(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)]"
                  disabled={!phoneNumber || isProcessing}
                  onClick={handleRecharge}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Confirm Recharge"
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <MobileBottomNav />
    </div>
  );
}
