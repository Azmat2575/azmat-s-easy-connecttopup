import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { useWallet } from "@/hooks/useWallet";
import { SpinWheel } from "@/components/dashboard/SpinWheel";
import { WalletCard } from "@/components/dashboard/WalletCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CashbackCard } from "@/components/dashboard/CashbackCard";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { 
  Wallet,
  Gift,
  TrendingUp,
  Star,
  Smartphone,
  Send,
  History,
  Settings,
  Crown
} from "lucide-react";

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const { wallet } = useWallet();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {profile?.full_name || 'User'}! 👋
            </h1>
            <p className="text-muted-foreground">
              Your one-stop solution for recharges, transfers and more
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column - Wallet & Actions */}
            <div className="lg:col-span-2 space-y-6">
              {/* Wallet Card */}
              <WalletCard />

              {/* Quick Actions */}
              <QuickActions />

              {/* Recent Transactions */}
              <RecentTransactions />
            </div>

            {/* Right Column - Spin & Cashback */}
            <div className="space-y-6">
              {/* Spin & Win */}
              <SpinWheel />

              {/* Cashback */}
              <CashbackCard />

              {/* Referral Card */}
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Gift className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Refer & Earn</h3>
                    <p className="text-sm text-muted-foreground">PKR 100 per referral</p>
                  </div>
                </div>
                <div className="p-3 bg-background/50 rounded-lg mb-4">
                  <code className="text-sm font-mono">REF-{user?.id?.slice(0, 8).toUpperCase()}</code>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Share Referral Link
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}