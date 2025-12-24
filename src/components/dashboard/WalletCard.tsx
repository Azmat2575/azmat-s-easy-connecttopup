import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/hooks/useWallet";
import { Wallet, Plus, ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { WalletTopupDialog } from "@/components/wallet/WalletTopupDialog";

export function WalletCard() {
  const { wallet, isLoading } = useWallet();
  const [showBalance, setShowBalance] = useState(true);
  const [topupOpen, setTopupOpen] = useState(false);
  
  const balance = wallet?.balance || 0;

  return (
    <>
      <Card className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent opacity-95" />
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative p-6 text-primary-foreground">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-white/20 backdrop-blur">
                <Wallet className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm opacity-80">Available Balance</p>
                <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-bold">
                    {showBalance ? `PKR ${balance.toLocaleString()}` : '••••••'}
                  </h2>
                  <button 
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-1 hover:bg-white/10 rounded"
                  >
                    {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
            {wallet?.is_frozen && (
              <Badge variant="destructive">Frozen</Badge>
            )}
          </div>

          <div className="flex gap-3">
            <Button 
              variant="secondary" 
              className="flex-1 bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
              onClick={() => setTopupOpen(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Top Up
            </Button>
            <Button 
              variant="secondary" 
              className="flex-1 bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
            >
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Withdraw
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/20">
            <div>
              <p className="text-sm opacity-70">This Month Spent</p>
              <p className="text-lg font-semibold">PKR 2,450</p>
            </div>
            <div>
              <p className="text-sm opacity-70">Total Cashback</p>
              <p className="text-lg font-semibold text-accent-foreground">PKR 125</p>
            </div>
          </div>
        </div>
      </Card>

      <WalletTopupDialog open={topupOpen} onOpenChange={setTopupOpen} />
    </>
  );
}