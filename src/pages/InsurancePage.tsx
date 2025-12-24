import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { 
  Shield,
  Heart,
  Car,
  Home,
  Smartphone,
  Plane,
  CheckCircle2,
  ArrowRight,
  Clock,
  FileText,
  Umbrella
} from "lucide-react";

const insuranceProducts = [
  {
    id: 'health',
    icon: Heart,
    title: 'Health Insurance',
    description: 'Hospital bills coverage up to PKR 500,000',
    premium: '999',
    coverage: '500,000',
    features: ['Hospital Coverage', 'OPD Expenses', '24/7 Support'],
    color: 'from-red-500 to-pink-500',
    popular: true
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Insurance',
    description: 'Protect your phone from theft & damage',
    premium: '299',
    coverage: '100,000',
    features: ['Theft Coverage', 'Screen Damage', 'Quick Claims'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'travel',
    icon: Plane,
    title: 'Travel Insurance',
    description: 'International travel protection',
    premium: '1,499',
    coverage: '1,000,000',
    features: ['Medical Abroad', 'Trip Cancellation', 'Lost Baggage'],
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'vehicle',
    icon: Car,
    title: 'Vehicle Insurance',
    description: 'Third party & comprehensive coverage',
    premium: '2,999',
    coverage: '2,000,000',
    features: ['Accident Cover', 'Third Party', 'Roadside Help'],
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 'home',
    icon: Home,
    title: 'Home Insurance',
    description: 'Protect your home from disasters',
    premium: '1,999',
    coverage: '3,000,000',
    features: ['Fire Coverage', 'Theft Coverage', 'Natural Disasters'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'life',
    icon: Umbrella,
    title: 'Life Insurance',
    description: 'Financial security for your family',
    premium: '499',
    coverage: '1,000,000',
    features: ['Death Benefit', 'Accidental Cover', 'Easy Claims'],
    color: 'from-teal-500 to-cyan-500'
  }
];

const InsurancePage = () => {
  const { user } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const handleBuyInsurance = (productId: string) => {
    if (!user) {
      toast.error('Please login to purchase insurance');
      return;
    }
    const product = insuranceProducts.find(p => p.id === productId);
    toast.success(`Processing ${product?.title} subscription...`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 bg-success/10 text-success border-success/20">
              <Shield className="h-3 w-3 mr-1" />
              Mini Insurance
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Protect What <span className="text-gradient">Matters Most</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Affordable micro-insurance starting from just PKR 299/month. Instant activation, hassle-free claims.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">Active Policies</p>
              </CardContent>
            </Card>
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-success">98%</p>
                <p className="text-sm text-muted-foreground">Claims Approved</p>
              </CardContent>
            </Card>
            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-accent">24hrs</p>
                <p className="text-sm text-muted-foreground">Claim Processing</p>
              </CardContent>
            </Card>
            <Card className="bg-warning/5 border-warning/20">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-warning">PKR 299</p>
                <p className="text-sm text-muted-foreground">Starting From</p>
              </CardContent>
            </Card>
          </div>

          {/* Insurance Products */}
          <h2 className="text-xl font-semibold mb-6">Choose Your Coverage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {insuranceProducts.map((product) => {
              const Icon = product.icon;
              const isSelected = selectedProduct === product.id;
              
              return (
                <Card 
                  key={product.id}
                  className={`relative cursor-pointer transition-all hover:shadow-lg overflow-hidden ${
                    isSelected ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedProduct(isSelected ? null : product.id)}
                >
                  {product.popular && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-success text-success-foreground">Popular</Badge>
                    </div>
                  )}
                  
                  <CardHeader className="pb-2">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br ${product.color}`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-lg">{product.title}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <div>
                        <span className="text-sm text-muted-foreground">Premium</span>
                        <p className="text-2xl font-bold">PKR {product.premium}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-muted-foreground">Coverage</span>
                        <p className="font-semibold text-success">PKR {product.coverage}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={isSelected ? "default" : "outline"}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuyInsurance(product.id);
                      }}
                    >
                      {isSelected ? 'Buy Now' : 'Select Plan'}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* My Policies */}
          <Card className="mb-10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                My Active Policies
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No active policies</p>
                  <p className="text-sm">Choose a plan above to get started</p>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Please login to view your policies</p>
                  <Button className="mt-4" variant="outline" asChild>
                    <a href="/auth">Login</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* How It Works */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold mb-6 text-center">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: 1, title: 'Choose Plan', desc: 'Select insurance that fits your needs' },
                { step: 2, title: 'Pay Premium', desc: 'Monthly payment from your wallet' },
                { step: 3, title: 'Get Covered', desc: 'Instant activation of your policy' },
                { step: 4, title: 'Claim Easily', desc: 'Submit claims via app in minutes' }
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Instant Activation</h3>
                <p className="text-sm text-muted-foreground">Coverage starts immediately</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Easy Claims</h3>
                <p className="text-sm text-muted-foreground">Submit claims in 2 minutes</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Shield className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Trusted Partners</h3>
                <p className="text-sm text-muted-foreground">Leading insurance providers</p>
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

export default InsurancePage;
