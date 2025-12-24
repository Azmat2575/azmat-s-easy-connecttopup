import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  HandHeart, 
  Smartphone, 
  Send, 
  Check, 
  Copy, 
  Share2,
  ArrowLeft,
  Loader2,
  Globe,
  Users
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useNetworks } from "@/hooks/useNetworks";
import { cn } from "@/lib/utils";

export default function RequestTopupPage() {
  const navigate = useNavigate();
  const { data: networks } = useNetworks();
  
  const [step, setStep] = useState<"form" | "success">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestData, setRequestData] = useState({
    requesterPhone: "",
    requesterName: "",
    recipientEmail: "",
    amount: "",
    networkId: "",
    message: ""
  });
  const [requestId, setRequestId] = useState<string>("");
  const [requestLink, setRequestLink] = useState<string>("");

  const handleSubmit = async () => {
    if (!requestData.requesterPhone || !requestData.amount) {
      toast.error("Please fill in required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase
        .from('topup_requests')
        .insert({
          requester_phone: requestData.requesterPhone,
          requester_name: requestData.requesterName || null,
          recipient_email: requestData.recipientEmail || null,
          amount: parseFloat(requestData.amount),
          network_id: requestData.networkId || null,
          message: requestData.message || null
        })
        .select()
        .single();

      if (error) throw error;

      setRequestId(data.id);
      setRequestLink(`${window.location.origin}/fulfill-request/${data.id}`);
      setStep("success");
      toast.success("Request created successfully!");
    } catch (error) {
      console.error('Request error:', error);
      toast.error("Failed to create request");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(requestLink);
    toast.success("Link copied to clipboard!");
  };

  const shareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Top-up Request',
          text: `${requestData.requesterName || 'Someone'} is requesting Rs. ${requestData.amount} mobile top-up`,
          url: requestLink
        });
      } catch (err) {
        copyLink();
      }
    } else {
      copyLink();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 pb-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500 text-white py-12">
          <div className="container">
            <div className="flex items-center gap-4 mb-4">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <HandHeart className="h-12 w-12" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Request Top-up</h1>
            <p className="text-white/80 max-w-xl">
              Need a recharge? Request from friends or family anywhere in the world!
            </p>
          </div>
        </section>

        <div className="container py-8 max-w-lg mx-auto">
          {step === "form" ? (
            <Card className="p-6 space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Your Details</h2>
                <p className="text-sm text-muted-foreground">Tell us about your top-up request</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Your Phone Number *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">+92</span>
                    <Input
                      type="tel"
                      placeholder="3XX XXXXXXX"
                      value={requestData.requesterPhone}
                      onChange={(e) => setRequestData(prev => ({ ...prev, requesterPhone: e.target.value }))}
                      className="pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Your Name</label>
                  <Input
                    placeholder="Enter your name"
                    value={requestData.requesterName}
                    onChange={(e) => setRequestData(prev => ({ ...prev, requesterName: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Select Network</label>
                  <div className="grid grid-cols-4 gap-2">
                    {networks?.map((network) => (
                      <button
                        key={network.id}
                        onClick={() => setRequestData(prev => ({ ...prev, networkId: network.id }))}
                        className={cn(
                          "p-3 rounded-lg border-2 text-center transition-all",
                          requestData.networkId === network.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <span className="text-xs font-medium">{network.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Amount (PKR) *</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={requestData.amount}
                    onChange={(e) => setRequestData(prev => ({ ...prev, amount: e.target.value }))}
                  />
                  <div className="flex gap-2 mt-2">
                    {[100, 200, 500, 1000].map(amt => (
                      <Button
                        key={amt}
                        variant="outline"
                        size="sm"
                        onClick={() => setRequestData(prev => ({ ...prev, amount: amt.toString() }))}
                        className={cn(requestData.amount === amt.toString() && "border-primary bg-primary/5")}
                      >
                        Rs. {amt}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Send Request To (Email)</label>
                  <Input
                    type="email"
                    placeholder="friend@example.com"
                    value={requestData.recipientEmail}
                    onChange={(e) => setRequestData(prev => ({ ...prev, recipientEmail: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Message (Optional)</label>
                  <Textarea
                    placeholder="Add a personal message..."
                    value={requestData.message}
                    onChange={(e) => setRequestData(prev => ({ ...prev, message: e.target.value }))}
                    rows={3}
                  />
                </div>
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
                size="lg"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating Request...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Create Request
                  </>
                )}
              </Button>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-6 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  Worldwide
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  1M+ Users
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-6 text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-2">Request Created!</h2>
                <p className="text-muted-foreground">
                  Share this link with anyone to receive your top-up
                </p>
              </div>

              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-2">Your Request Link</p>
                <div className="flex items-center gap-2">
                  <Input value={requestLink} readOnly className="text-xs" />
                  <Button variant="outline" size="icon" onClick={copyLink}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-500"
                  onClick={shareLink}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Request
                </Button>
                
                <Button variant="outline" className="w-full" onClick={() => {
                  setStep("form");
                  setRequestData({
                    requesterPhone: "",
                    requesterName: "",
                    recipientEmail: "",
                    amount: "",
                    networkId: "",
                    message: ""
                  });
                }}>
                  Create New Request
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                This request expires in 7 days
              </p>
            </Card>
          )}
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
