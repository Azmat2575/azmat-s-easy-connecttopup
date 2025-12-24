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
  QrCode,
  Camera,
  Smartphone,
  Store,
  Shield,
  Zap,
  Copy,
  Share2,
  Download,
  CheckCircle2
} from "lucide-react";

const QRPaymentsPage = () => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [merchantId, setMerchantId] = useState('');

  const handlePay = () => {
    if (!user) {
      toast.error('Please login to make payment');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    toast.success('Payment initiated! Redirecting to confirmation...');
  };

  const copyQRLink = () => {
    const link = `${window.location.origin}/pay/${user?.id || 'guest'}`;
    navigator.clipboard.writeText(link);
    toast.success('Payment link copied!');
  };

  const shareQR = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Pay Me via QR',
        text: 'Scan this QR code or use the link to pay me',
        url: `${window.location.origin}/pay/${user?.id || 'guest'}`
      });
    } else {
      copyQRLink();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-4xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
              <QrCode className="h-3 w-3 mr-1" />
              QR Payments
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Pay & Receive via <span className="text-gradient">QR Code</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Scan to pay at any shop or generate your own QR to receive payments
            </p>
          </div>

          <Tabs defaultValue="scan" className="space-y-8">
            <TabsList className="grid grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="scan" className="flex items-center gap-2">
                <Camera className="h-4 w-4" />
                Scan & Pay
              </TabsTrigger>
              <TabsTrigger value="receive" className="flex items-center gap-2">
                <QrCode className="h-4 w-4" />
                Receive Money
              </TabsTrigger>
            </TabsList>

            {/* Scan & Pay Tab */}
            <TabsContent value="scan" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    Scan QR Code
                  </CardTitle>
                  <CardDescription>
                    Point your camera at a merchant's QR code to pay
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Camera Preview Area */}
                  <div className="bg-muted/50 rounded-2xl aspect-square max-w-sm mx-auto flex flex-col items-center justify-center border-2 border-dashed border-border">
                    <div className="w-48 h-48 relative mb-4">
                      <div className="absolute inset-0 border-4 border-primary rounded-2xl">
                        <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary rounded-tl-lg -translate-x-1 -translate-y-1" />
                        <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-primary rounded-tr-lg translate-x-1 -translate-y-1" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-primary rounded-bl-lg -translate-x-1 translate-y-1" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary rounded-br-lg translate-x-1 translate-y-1" />
                      </div>
                      <Camera className="h-16 w-16 text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <p className="text-sm text-muted-foreground text-center px-4">
                      Camera access required to scan QR codes
                    </p>
                    <Button className="mt-4">
                      <Camera className="h-4 w-4 mr-2" />
                      Open Camera
                    </Button>
                  </div>

                  {/* Manual Entry */}
                  <div className="space-y-4">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                          Or enter manually
                        </span>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="merchantId">Merchant ID / Phone Number</Label>
                        <Input
                          id="merchantId"
                          placeholder="Enter merchant ID or mobile number"
                          value={merchantId}
                          onChange={(e) => setMerchantId(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">Amount (PKR)</Label>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="Enter amount"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>
                      <Button className="w-full" size="lg" onClick={handlePay}>
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Merchants */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Store className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No recent QR payments</p>
                    <p className="text-sm">Your payment history will appear here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Receive Money Tab */}
            <TabsContent value="receive" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <QrCode className="h-5 w-5 text-primary" />
                    Your Payment QR
                  </CardTitle>
                  <CardDescription>
                    Share this QR code to receive payments
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* QR Code Display */}
                  <div className="bg-card rounded-2xl p-8 max-w-sm mx-auto border-2">
                    <div className="bg-background p-4 rounded-xl">
                      {/* Placeholder QR Code - In production, generate actual QR */}
                      <div className="aspect-square bg-gradient-to-br from-foreground to-foreground/80 rounded-lg flex items-center justify-center">
                        <div className="w-[90%] h-[90%] bg-background rounded flex items-center justify-center">
                          <QrCode className="h-32 w-32 text-foreground" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="font-semibold">{user?.email || 'Your Name'}</p>
                      <p className="text-sm text-muted-foreground">Scan to pay me</p>
                    </div>
                  </div>

                  {/* Optional Amount */}
                  <div className="space-y-2 max-w-sm mx-auto">
                    <Label>Request specific amount (optional)</Label>
                    <Input
                      type="number"
                      placeholder="Enter amount in PKR"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                    {amount && (
                      <p className="text-sm text-muted-foreground text-center">
                        QR updated to request PKR {parseFloat(amount).toLocaleString()}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 justify-center">
                    <Button variant="outline" onClick={copyQRLink}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Link
                    </Button>
                    <Button variant="outline" onClick={shareQR}>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Requests */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Received Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No payments received yet</p>
                    <p className="text-sm">Share your QR to start receiving</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Zap className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Instant Payments</h3>
                <p className="text-sm text-muted-foreground">Pay in seconds via QR</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <Shield className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">100% Secure</h3>
                <p className="text-sm text-muted-foreground">Encrypted transactions</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Store className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">All Merchants</h3>
                <p className="text-sm text-muted-foreground">Pay at any QR-enabled shop</p>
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

export default QRPaymentsPage;
