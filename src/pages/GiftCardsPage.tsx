import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Gift, 
  ShoppingBag, 
  Gamepad2, 
  Utensils, 
  Film, 
  Plane, 
  Heart,
  Search,
  Loader2,
  Percent,
  ArrowLeft
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  ShoppingBag,
  Gamepad2,
  Utensils,
  Film,
  Plane,
  Heart,
};

export default function GiftCardsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wallet } = useWallet();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: categories } = useQuery({
    queryKey: ['gift-card-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('gift_card_categories')
        .select('*')
        .eq('is_active', true)
        .order('name');
      if (error) throw error;
      return data;
    }
  });

  const { data: giftCards, isLoading } = useQuery({
    queryKey: ['gift-cards', selectedCategory],
    queryFn: async () => {
      let query = supabase
        .from('gift_cards')
        .select('*, gift_card_categories(name, code, icon)')
        .eq('is_active', true);
      
      if (selectedCategory !== 'all') {
        query = query.eq('category_id', selectedCategory);
      }
      
      const { data, error } = await query.order('name');
      if (error) throw error;
      return data;
    }
  });

  const filteredCards = giftCards?.filter(card => 
    card.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectCard = (card: any) => {
    setSelectedCard(card);
    const amounts = card.fixed_amounts as number[];
    setSelectedAmount(amounts?.[0] || card.min_amount);
    setShowPurchaseDialog(true);
  };

  const handlePurchase = async () => {
    if (!user) {
      toast.error("Please login to continue");
      navigate("/auth");
      return;
    }

    if (!selectedAmount) {
      toast.error("Please select an amount");
      return;
    }

    const finalPrice = selectedAmount - (selectedAmount * (selectedCard.discount_percentage || 0) / 100);

    if ((wallet?.balance || 0) < finalPrice) {
      toast.error("Insufficient wallet balance");
      return;
    }

    setIsProcessing(true);
    try {
      // Create transaction
      const { error } = await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          type: 'gift_card',
          amount: finalPrice,
          status: 'completed',
          currency: 'PKR',
          metadata: {
            gift_card_id: selectedCard.id,
            gift_card_name: selectedCard.name,
            amount: selectedAmount
          }
        });

      if (error) throw error;

      toast.success(`${selectedCard.name} purchased successfully!`);
      setShowPurchaseDialog(false);
      navigate("/history");
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error("Purchase failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 pb-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white py-12">
          <div className="container">
            <div className="flex items-center gap-4 mb-4">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <Gift className="h-12 w-12" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Gift Cards</h1>
            <p className="text-white/80 max-w-xl">
              Send digital gift cards to friends and family instantly. Gaming, shopping, entertainment & more!
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <div className="container py-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search gift cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="w-full justify-start overflow-x-auto flex-nowrap bg-transparent gap-2 h-auto p-0">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
              >
                All
              </TabsTrigger>
              {categories?.map((cat) => {
                const Icon = iconMap[cat.icon] || Gift;
                return (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {cat.name}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        {/* Gift Cards Grid */}
        <div className="container pb-8">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredCards?.map((card) => (
                <Card 
                  key={card.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => handleSelectCard(card)}
                >
                  <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative">
                    <Gift className="h-12 w-12 text-muted-foreground group-hover:scale-110 transition-transform" />
                    {card.discount_percentage > 0 && (
                      <Badge className="absolute top-2 right-2 bg-red-500">
                        <Percent className="h-3 w-3 mr-1" />
                        {card.discount_percentage}% OFF
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-1">{card.name}</h3>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{card.description}</p>
                    <p className="text-sm font-bold text-primary">
                      Rs. {card.min_amount} - Rs. {card.max_amount}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {filteredCards?.length === 0 && !isLoading && (
            <div className="text-center py-12 text-muted-foreground">
              <Gift className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No gift cards found</p>
            </div>
          )}
        </div>
      </main>

      {/* Purchase Dialog */}
      <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Purchase Gift Card</DialogTitle>
          </DialogHeader>
          
          {selectedCard && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold">{selectedCard.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedCard.description}</p>
                  {selectedCard.discount_percentage > 0 && (
                    <Badge variant="destructive" className="mt-1">
                      {selectedCard.discount_percentage}% Discount
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Select Amount</label>
                <div className="grid grid-cols-3 gap-2">
                  {(selectedCard.fixed_amounts as number[])?.map((amount: number) => (
                    <Button
                      key={amount}
                      variant={selectedAmount === amount ? "default" : "outline"}
                      onClick={() => setSelectedAmount(amount)}
                      className="h-12"
                    >
                      Rs. {amount}
                    </Button>
                  ))}
                </div>
              </div>

              {selectedAmount && (
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Card Value</span>
                    <span>Rs. {selectedAmount}</span>
                  </div>
                  {selectedCard.discount_percentage > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({selectedCard.discount_percentage}%)</span>
                      <span>- Rs. {(selectedAmount * selectedCard.discount_percentage / 100).toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold border-t pt-2">
                    <span>You Pay</span>
                    <span className="text-primary">
                      Rs. {(selectedAmount - (selectedAmount * (selectedCard.discount_percentage || 0) / 100)).toFixed(0)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowPurchaseDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600"
                  disabled={!selectedAmount || isProcessing}
                  onClick={handlePurchase}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Purchase Now"
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
