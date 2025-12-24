import { useState, useMemo, useEffect } from "react";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NetworkSelector } from "@/components/packages/NetworkSelector";
import { PackageCard } from "@/components/packages/PackageCard";
import { FilterDropdowns } from "@/components/packages/FilterDropdowns";
import { CreatePackagePromo } from "@/components/packages/CreatePackagePromo";
import { RecentPackages } from "@/components/packages/RecentPackages";
import { CountrySelector, type Country } from "@/components/country/CountrySelector";
import { InternationalPhoneInput } from "@/components/country/InternationalPhoneInput";
import {
  ArrowLeft, 
  Search, 
  Loader2,
  Star,
  History,
  X,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNetworks, usePackages } from "@/hooks/useNetworks";
import { useCountries, useNetworksByCountry } from "@/hooks/useCountries";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function RechargePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { data: countries = [] } = useCountries();
  const { data: allNetworks, isLoading: networksLoading } = useNetworks();
  const { data: packages, isLoading: packagesLoading } = usePackages();

  // Get country from URL or default to Pakistan
  const urlCountry = searchParams.get("country");
  const urlPhone = searchParams.get("phone");

  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "recent">("all");
  const [phoneNumber, setPhoneNumber] = useState(urlPhone || "");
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

  // Set default country on mount
  useEffect(() => {
    if (countries.length > 0 && !selectedCountry) {
      const defaultCountry = countries.find(c => c.code === (urlCountry || "PK"));
      if (defaultCountry) {
        setSelectedCountry(defaultCountry);
      }
    }
  }, [countries, urlCountry, selectedCountry]);

  // Filter networks by selected country
  const networks = useMemo(() => {
    if (!allNetworks || !selectedCountry) return allNetworks || [];
    return allNetworks.filter(n => n.country_id === selectedCountry.id);
  }, [allNetworks, selectedCountry]);

  // Reset network selection when country changes
  useEffect(() => {
    setSelectedNetwork(null);
  }, [selectedCountry?.id]);

  const prefixToNetwork: Record<string, string> = {
    "030": "jazz",
    "031": "zong",
    "034": "telenor",
    "033": "ufone",
  };

  const detectNetwork = (number: string) => {
    // Only detect for Pakistan
    if (selectedCountry?.code !== "PK") return null;
    
    const cleaned = number.replace(/\D/g, "");
    if (cleaned.length >= 3) {
      const prefix = cleaned.substring(0, 3);
      return prefixToNetwork[prefix] || null;
    }
    return null;
  };

  const handlePhoneChange = (value: string) => {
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

      // Filter by country through network
      const network = allNetworks?.find(n => n.id === pkg.network_id);
      const matchesCountry = !selectedCountry || network?.country_id === selectedCountry.id;

      return matchesSearch && matchesNetwork && matchesType && matchesValidity && matchesCountry;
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
  }, [packages, searchQuery, selectedNetwork, typeFilter, validityFilter, sortBy, selectedCountry, allNetworks]);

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
    const network = allNetworks?.find(n => n.id === pkg?.network_id);
    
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
      const fullPhoneNumber = selectedCountry?.dial_code 
        ? `${selectedCountry.dial_code}${phoneNumber.replace(/^0+/, '')}`
        : phoneNumber;

      const { data: transaction, error: txnError } = await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'recharge',
          amount: finalPrice,
          profit: profit,
          status: 'pending',
          currency: selectedCountry?.code === 'PK' ? 'PKR' : 'USD',
          metadata: {
            country: selectedCountry?.code,
            country_name: selectedCountry?.name
          }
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
          phone_number: fullPhoneNumber,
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

      toast.success(`Recharge of ${selectedCountry?.code === 'PK' ? 'Rs.' : '$'} ${finalPrice.toFixed(0)} successful!`);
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
  const selectedNetworkData = allNetworks?.find(n => n.id === selectedPkg?.network_id);
  const currencySymbol = selectedCountry?.code === 'PK' ? 'Rs.' : '$';

  // Get badges for featured packages
  const getBadge = (pkg: typeof packages[0]) => {
    if (pkg.category === 'popular') return { text: "Best deal!", color: "bg-green-500" };
    if (pkg.data_mb && pkg.data_mb >= 50000) return { text: "New Pro Max Offer", color: "bg-orange-500" };
    if (pkg.official_price && pkg.official_price > pkg.base_price) {
      return { text: `Discount ${currencySymbol}${(pkg.official_price - pkg.base_price).toFixed(0)}`, color: "bg-red-500" };
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] text-white sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <h1 className="text-xl font-bold">International Top-up</h1>
          </div>
          
          <button 
            onClick={() => setShowSearch(!showSearch)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Search className="h-6 w-6" />
          </button>
        </div>

        {/* Country Selector */}
        <div className="px-4 pb-4">
          <CountrySelector
            countries={countries}
            selected={selectedCountry}
            onSelect={setSelectedCountry}
            placeholder="Select destination country"
            className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
          />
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
                  "flex-1 h-full rounded-none border-b-2 data-[state=active]:border-[hsl(195,100%,35%)] data-[state=active]:text-[hsl(195,100%,35%)]",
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
                  "flex-1 h-full rounded-none border-b-2 data-[state=active]:border-[hsl(195,100%,35%)] data-[state=active]:text-[hsl(195,100%,35%)]",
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
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-[hsl(195,100%,35%)]" />
            </div>
          ) : networks.length > 0 ? (
            <NetworkSelector
              networks={networks || []}
              selected={selectedNetwork}
              onSelect={setSelectedNetwork}
            />
          ) : (
            <div className="py-6 text-center text-muted-foreground">
              <Globe className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Select a country to see available operators</p>
            </div>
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
                <Loader2 className="h-8 w-8 animate-spin text-[hsl(195,100%,35%)]" />
              </div>
            ) : (
              <div className="px-4 space-y-4">
                {filteredPackages.map((pkg) => {
                  const network = allNetworks?.find(n => n.id === pkg.network_id);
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
                    <Globe className="h-12 w-12 mx-auto mb-4 opacity-30" />
                    <p className="text-lg font-medium">No packages found</p>
                    <p className="text-sm mt-1">
                      {selectedCountry 
                        ? `Packages for ${selectedCountry.name} coming soon!`
                        : "Select a country to browse packages"}
                    </p>
                    <Button 
                      variant="link" 
                      onClick={() => {
                        setSelectedNetwork(null);
                        setTypeFilter("all");
                        setValidityFilter("all");
                        setSearchQuery("");
                      }}
                      className="text-[hsl(195,100%,35%)] mt-4"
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
                  className="bg-[hsl(195,100%,35%)] hover:bg-[hsl(195,100%,30%)] rounded-full shrink-0"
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
                  <span className="text-2xl">{selectedCountry?.flag_emoji}</span>
                  <div>
                    <span className="font-medium">{selectedNetworkData?.name}</span>
                    <span className="text-sm text-muted-foreground ml-2">({selectedCountry?.name})</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold">{selectedPkg.name}</h3>
                <p className="text-2xl font-bold text-[hsl(195,100%,35%)] mt-2">
                  {currencySymbol} {calculatePrice(selectedPkg.base_price, selectedPkg.profit_margin || 5).toFixed(0)}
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
                <InternationalPhoneInput
                  countries={countries}
                  selectedCountry={selectedCountry}
                  onCountryChange={setSelectedCountry}
                  phoneNumber={phoneNumber}
                  onPhoneChange={setPhoneNumber}
                  placeholder="Enter phone number"
                />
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
                  className="flex-1 bg-[hsl(195,100%,35%)] hover:bg-[hsl(195,100%,30%)]"
                  disabled={!phoneNumber || isProcessing}
                  onClick={handleRecharge}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Pay ${currencySymbol} ${selectedPkg ? calculatePrice(selectedPkg.base_price, selectedPkg.profit_margin || 5).toFixed(0) : 0}`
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
