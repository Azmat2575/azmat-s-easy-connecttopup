import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  Zap, 
  Flame, 
  Droplet, 
  Wifi, 
  Smartphone,
  Search,
  ArrowRight,
  CheckCircle2,
  Clock
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  Zap: Zap,
  Flame: Flame,
  Droplet: Droplet,
  Wifi: Wifi,
  Smartphone: Smartphone
};

const BillsPage = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [consumerNumber, setConsumerNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const { data: categories = [] } = useQuery({
    queryKey: ['bill-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('bill_categories')
        .select('*')
        .eq('is_active', true);
      if (error) throw error;
      return data;
    }
  });

  const { data: providers = [] } = useQuery({
    queryKey: ['bill-providers', selectedCategory],
    queryFn: async () => {
      if (!selectedCategory) return [];
      const { data, error } = await supabase
        .from('bill_providers')
        .select('*')
        .eq('category_id', selectedCategory)
        .eq('is_active', true);
      if (error) throw error;
      return data;
    },
    enabled: !!selectedCategory
  });

  const { data: recentBills = [] } = useQuery({
    queryKey: ['recent-bills', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from('bill_payments')
        .select('*, bill_providers(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const handleSearchBill = async () => {
    if (!consumerNumber) {
      toast.error('Please enter consumer number');
      return;
    }
    setIsSearching(true);
    // Simulate bill fetch - in real app this would call an API
    setTimeout(() => {
      setIsSearching(false);
      toast.success('Bill fetched successfully!');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Pay Your Bills <span className="text-gradient">Instantly</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Pay electricity, gas, water, internet and mobile bills in seconds. Safe, secure & instant.
            </p>
          </div>

          {/* Bill Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-10">
            {categories.map((category: any) => {
              const IconComponent = iconMap[category.icon] || Zap;
              const isSelected = selectedCategory === category.id;
              return (
                <Card 
                  key={category.id}
                  className={`cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${
                    isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setSelectedCategory(isSelected ? null : category.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center ${
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                    }`}>
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <h3 className="font-semibold text-foreground">{category.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bill Payment Form */}
          {selectedCategory && (
            <Card className="mb-10 animate-fade-in">
              <CardHeader>
                <CardTitle>Enter Bill Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Provider Selection */}
                {providers.length > 0 && (
                  <div>
                    <Label className="mb-3 block">Select Provider</Label>
                    <div className="flex flex-wrap gap-3">
                      {providers.map((provider: any) => (
                        <Button
                          key={provider.id}
                          variant="outline"
                          className="h-auto py-3 px-4"
                        >
                          {provider.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Consumer Number Input */}
                <div className="space-y-2">
                  <Label htmlFor="consumer">Consumer Number / Reference ID</Label>
                  <div className="flex gap-3">
                    <Input
                      id="consumer"
                      placeholder="Enter your consumer number"
                      value={consumerNumber}
                      onChange={(e) => setConsumerNumber(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      onClick={handleSearchBill}
                      disabled={isSearching}
                    >
                      {isSearching ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Fetch Bill
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Bill Details Preview (mock) */}
                <div className="bg-muted/50 rounded-xl p-6">
                  <div className="text-center text-muted-foreground">
                    <Search className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Enter consumer number to fetch bill details</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Bills */}
          {recentBills.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Recent Bills</h2>
              <div className="space-y-3">
                {recentBills.map((bill: any) => (
                  <Card key={bill.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Zap className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{bill.consumer_number}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(bill.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">PKR {bill.amount?.toLocaleString()}</p>
                        <Badge variant={bill.status === 'completed' ? 'default' : 'secondary'}>
                          {bill.status === 'completed' ? (
                            <><CheckCircle2 className="h-3 w-3 mr-1" /> Paid</>
                          ) : (
                            <><Clock className="h-3 w-3 mr-1" /> Pending</>
                          )}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Instant Payment</h3>
                <p className="text-sm text-muted-foreground">Bills paid in seconds</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Zap className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">All Providers</h3>
                <p className="text-sm text-muted-foreground">100+ bill companies</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <ArrowRight className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Auto-Pay</h3>
                <p className="text-sm text-muted-foreground">Never miss a bill</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default BillsPage;
