import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useWallet";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  Gift,
  Users,
  Calendar,
  Trophy,
  Sparkles,
  Copy,
  Share2,
  CheckCircle2,
  Star,
  Zap
} from "lucide-react";

const EarnPage = () => {
  const { user } = useAuth();
  const { profile } = useProfile();
  const queryClient = useQueryClient();

  const { data: todayReward } = useQuery({
    queryKey: ['today-reward', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('daily_rewards')
        .select('*')
        .eq('user_id', user.id)
        .eq('reward_type', 'daily_checkin')
        .gte('claimed_at', today)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const { data: totalRewards = 0 } = useQuery({
    queryKey: ['total-rewards', user?.id],
    queryFn: async () => {
      if (!user?.id) return 0;
      const { data, error } = await supabase
        .from('daily_rewards')
        .select('amount')
        .eq('user_id', user.id);
      if (error) throw error;
      return data.reduce((sum, r) => sum + (r.amount || 0), 0);
    },
    enabled: !!user?.id
  });

  const { data: referrals = [] } = useQuery({
    queryKey: ['referrals', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data, error } = await supabase
        .from('referrals')
        .select('*')
        .eq('referrer_id', user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const claimDailyMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error('Not authenticated');
      const { error } = await supabase.from('daily_rewards').insert({
        user_id: user.id,
        reward_type: 'daily_checkin',
        amount: 5
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Daily reward claimed! +5 PKR');
      queryClient.invalidateQueries({ queryKey: ['today-reward'] });
      queryClient.invalidateQueries({ queryKey: ['total-rewards'] });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to claim reward');
    }
  });

  const copyReferralCode = () => {
    if (profile?.referral_code) {
      navigator.clipboard.writeText(profile.referral_code);
      toast.success('Referral code copied!');
    }
  };

  const shareReferralLink = () => {
    const link = `${window.location.origin}/auth?ref=${profile?.referral_code}`;
    if (navigator.share) {
      navigator.share({
        title: "Join Azmat's Recharge Hub",
        text: 'Sign up and get bonus rewards!',
        url: link
      });
    } else {
      navigator.clipboard.writeText(link);
      toast.success('Referral link copied!');
    }
  };

  const earnMethods = [
    {
      icon: Calendar,
      title: 'Daily Check-in',
      description: 'Claim PKR 5 daily just by logging in',
      reward: 'PKR 5/day',
      action: todayReward ? null : () => claimDailyMutation.mutate(),
      actionLabel: todayReward ? 'Claimed Today' : 'Claim Now',
      claimed: !!todayReward
    },
    {
      icon: Users,
      title: 'Refer Friends',
      description: 'Earn PKR 50 for each friend who signs up',
      reward: 'PKR 50/referral',
      action: shareReferralLink,
      actionLabel: 'Share Now'
    },
    {
      icon: Sparkles,
      title: 'Spin & Win',
      description: 'Spin the wheel daily for surprise rewards',
      reward: 'Up to PKR 100',
      action: () => window.location.href = '/dashboard',
      actionLabel: 'Go to Spin'
    },
    {
      icon: Trophy,
      title: 'Transaction Cashback',
      description: 'Get cashback on every recharge & transfer',
      reward: 'Up to 5%',
      action: null,
      actionLabel: 'Auto Applied'
    }
  ];

  // Calculate streak (mock for now)
  const streak = 3;
  const streakProgress = (streak / 7) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Earn <span className="text-gradient">Rewards</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Complete tasks, refer friends, and earn real money every day!
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
              <CardContent className="p-6">
                <Gift className="h-8 w-8 mb-3 opacity-80" />
                <p className="text-primary-foreground/80 text-sm">Total Earned</p>
                <p className="text-3xl font-bold">PKR {totalRewards.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success to-success/80 text-success-foreground">
              <CardContent className="p-6">
                <Users className="h-8 w-8 mb-3 opacity-80" />
                <p className="text-success-foreground/80 text-sm">Referrals</p>
                <p className="text-3xl font-bold">{referrals.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent to-accent/80 text-accent-foreground">
              <CardContent className="p-6">
                <Star className="h-8 w-8 mb-3 opacity-80" />
                <p className="text-accent-foreground/80 text-sm">Daily Streak</p>
                <p className="text-3xl font-bold">{streak} Days</p>
              </CardContent>
            </Card>
          </div>

          {/* Streak Progress */}
          <Card className="mb-10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Weekly Streak Bonus</h3>
                  <p className="text-sm text-muted-foreground">
                    Check in 7 days in a row to earn PKR 100 bonus!
                  </p>
                </div>
                <Badge variant="secondary">{streak}/7 days</Badge>
              </div>
              <Progress value={streakProgress} className="h-3 mb-3" />
              <div className="flex justify-between">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <div 
                    key={day}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      day <= streak 
                        ? 'bg-success text-success-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {day <= streak ? <CheckCircle2 className="h-5 w-5" /> : day}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Referral Code */}
          {profile?.referral_code && (
            <Card className="mb-10 border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Your Referral Code</h3>
                    <p className="text-sm text-muted-foreground">
                      Share this code with friends and earn PKR 50 for each signup!
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-background px-6 py-3 rounded-lg border-2 border-dashed border-primary">
                      <span className="text-2xl font-bold text-primary tracking-wider">
                        {profile.referral_code}
                      </span>
                    </div>
                    <Button variant="outline" size="icon" onClick={copyReferralCode}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button size="icon" onClick={shareReferralLink}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Earn Methods */}
          <h2 className="text-xl font-semibold mb-4">Ways to Earn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {earnMethods.map((method, index) => (
              <Card key={index} className="hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <method.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{method.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {method.description}
                          </p>
                        </div>
                        <Badge className="bg-success/10 text-success border-success/30">
                          {method.reward}
                        </Badge>
                      </div>
                      {method.action ? (
                        <Button 
                          className="mt-4" 
                          size="sm"
                          variant={method.claimed ? "secondary" : "default"}
                          disabled={method.claimed || claimDailyMutation.isPending}
                          onClick={method.action}
                        >
                          {method.claimed && <CheckCircle2 className="h-4 w-4 mr-2" />}
                          {method.actionLabel}
                        </Button>
                      ) : (
                        <Badge variant="outline" className="mt-4">
                          <Zap className="h-3 w-3 mr-1" />
                          {method.actionLabel}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Referrals */}
          {referrals.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Your Referrals</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {referrals.map((referral: any) => (
                      <div key={referral.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">Friend Joined</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(referral.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-success">+PKR {referral.bonus_amount}</p>
                          <Badge variant={referral.status === 'completed' ? 'default' : 'secondary'}>
                            {referral.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default EarnPage;
