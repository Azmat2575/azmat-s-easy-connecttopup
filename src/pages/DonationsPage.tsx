import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { 
  Heart,
  HandHeart,
  Moon,
  GraduationCap,
  Droplets,
  Building,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Users
} from "lucide-react";

const charityOrganizations = [
  {
    id: 'edhi',
    name: 'Edhi Foundation',
    description: 'Healthcare, orphanages & emergency services',
    logo: '🏥',
    verified: true
  },
  {
    id: 'shaukat-khanum',
    name: 'Shaukat Khanum Hospital',
    description: 'Cancer treatment & research',
    logo: '💗',
    verified: true
  },
  {
    id: 'saylani',
    name: 'Saylani Welfare',
    description: 'Food, education & healthcare for poor',
    logo: '🍽️',
    verified: true
  },
  {
    id: 'chippa',
    name: 'Chippa Foundation',
    description: 'Emergency rescue & ambulance services',
    logo: '🚑',
    verified: true
  },
  {
    id: 'akhuwat',
    name: 'Akhuwat Foundation',
    description: 'Interest-free microfinance & education',
    logo: '🤝',
    verified: true
  },
  {
    id: 'indus-hospital',
    name: 'Indus Hospital',
    description: 'Free quality healthcare for all',
    logo: '🏨',
    verified: true
  }
];

const donationCategories = [
  { id: 'zakat', icon: Moon, title: 'Zakat', color: 'from-green-500 to-emerald-600' },
  { id: 'sadaqah', icon: Heart, title: 'Sadaqah', color: 'from-pink-500 to-rose-500' },
  { id: 'fitrana', icon: HandHeart, title: 'Fitrana', color: 'from-purple-500 to-indigo-500' },
  { id: 'education', icon: GraduationCap, title: 'Education', color: 'from-blue-500 to-cyan-500' },
  { id: 'water', icon: Droplets, title: 'Water Well', color: 'from-sky-500 to-blue-500' },
  { id: 'masjid', icon: Building, title: 'Masjid', color: 'from-amber-500 to-orange-500' }
];

const quickAmounts = [100, 500, 1000, 2500, 5000, 10000];

const DonationsPage = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('zakat');
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [zakatAssets, setZakatAssets] = useState('');
  
  // Zakat calculation (2.5% of assets above nisab)
  const nisab = 134000; // Approximate nisab in PKR
  const zakatAmount = zakatAssets ? Math.max(0, (parseFloat(zakatAssets) - nisab) * 0.025) : 0;

  const handleDonate = () => {
    if (!user) {
      toast.error('Please login to donate');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!selectedOrg) {
      toast.error('Please select a charity organization');
      return;
    }
    const org = charityOrganizations.find(o => o.id === selectedOrg);
    toast.success(`Donating PKR ${parseFloat(amount).toLocaleString()} to ${org?.name}...`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 bg-success/10 text-success border-success/20">
              <HandHeart className="h-3 w-3 mr-1" />
              Charity & Donations
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Give with <span className="text-gradient">Compassion</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Pay Zakat, Sadaqah, Fitrana and support verified charities across Pakistan
            </p>
          </div>

          <Tabs defaultValue="donate" className="space-y-8">
            <TabsList className="grid grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="donate" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Donate Now
              </TabsTrigger>
              <TabsTrigger value="calculator" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                Zakat Calculator
              </TabsTrigger>
            </TabsList>

            {/* Donate Tab */}
            <TabsContent value="donate" className="space-y-8">
              {/* Donation Categories */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Select Category</h2>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {donationCategories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <Card 
                        key={cat.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                        }`}
                        onClick={() => setSelectedCategory(cat.id)}
                      >
                        <CardContent className="p-4 text-center">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 bg-gradient-to-br ${cat.color}`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <span className="text-sm font-medium">{cat.title}</span>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Amount Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Donation Amount</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {quickAmounts.map((amt) => (
                      <Button
                        key={amt}
                        variant={amount === String(amt) ? 'default' : 'outline'}
                        onClick={() => setAmount(String(amt))}
                        className="h-12"
                      >
                        PKR {amt.toLocaleString()}
                      </Button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">PKR</span>
                    <Input
                      type="number"
                      placeholder="Enter custom amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-12 h-14 text-xl"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Charity Organizations */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Choose Organization</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {charityOrganizations.map((org) => {
                    const isSelected = selectedOrg === org.id;
                    return (
                      <Card 
                        key={org.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                        }`}
                        onClick={() => setSelectedOrg(isSelected ? null : org.id)}
                      >
                        <CardContent className="p-4 flex items-start gap-4">
                          <div className="text-3xl">{org.logo}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{org.name}</h3>
                              {org.verified && (
                                <CheckCircle2 className="h-4 w-4 text-success" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{org.description}</p>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                          }`}>
                            {isSelected && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Donate Button */}
              <Button 
                className="w-full h-14 text-lg" 
                size="lg"
                onClick={handleDonate}
                disabled={!amount || !selectedOrg}
              >
                <Heart className="h-5 w-5 mr-2" />
                Donate PKR {amount ? parseFloat(amount).toLocaleString() : '0'}
              </Button>
            </TabsContent>

            {/* Zakat Calculator Tab */}
            <TabsContent value="calculator" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-primary" />
                    Zakat Calculator
                  </CardTitle>
                  <CardDescription>
                    Calculate your Zakat based on your total assets
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Total Assets Value (PKR)</Label>
                    <p className="text-xs text-muted-foreground mb-2">
                      Include: Cash, Gold, Silver, Investments, Business inventory, Receivable loans
                    </p>
                    <Input
                      type="number"
                      placeholder="Enter total value of your assets"
                      value={zakatAssets}
                      onChange={(e) => setZakatAssets(e.target.value)}
                      className="h-14 text-xl"
                    />
                  </div>

                  <div className="bg-muted/50 rounded-xl p-6 space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Assets</span>
                      <span className="font-medium">PKR {zakatAssets ? parseFloat(zakatAssets).toLocaleString() : '0'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nisab Threshold</span>
                      <span className="font-medium">PKR {nisab.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Zakat Rate</span>
                      <span className="font-medium">2.5%</span>
                    </div>
                    <hr className="border-border" />
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Zakat Due</span>
                      <span className="font-bold text-primary">PKR {zakatAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {zakatAmount > 0 && (
                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={() => {
                        setAmount(String(Math.round(zakatAmount)));
                        setSelectedCategory('zakat');
                      }}
                    >
                      Pay Zakat Now
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  )}

                  <p className="text-xs text-muted-foreground text-center">
                    * This is an approximate calculation. Please consult with a scholar for precise Zakat calculation.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <Heart className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="text-2xl font-bold">PKR 50M+</h3>
                <p className="text-sm text-muted-foreground">Donated through our platform</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="text-2xl font-bold">100K+</h3>
                <p className="text-sm text-muted-foreground">Lives impacted</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="text-2xl font-bold">6</h3>
                <p className="text-sm text-muted-foreground">Verified charities</p>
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

export default DonationsPage;
