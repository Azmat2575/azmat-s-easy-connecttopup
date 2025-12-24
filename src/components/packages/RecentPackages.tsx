import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { 
  History, 
  RefreshCw, 
  Bell, 
  Check,
  Loader2,
  Package
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface RecentPackage {
  id: string;
  phone_number: string;
  amount: number;
  status: string;
  created_at: string;
  package: {
    id: string;
    name: string;
    data_mb: number | null;
    minutes: number | null;
    sms_count: number | null;
    validity_days: number | null;
    base_price: number;
    profit_margin: number | null;
  } | null;
  network: {
    id: string;
    name: string;
    code: string;
  } | null;
}

interface RecentPackagesProps {
  onBuyAgain: (packageId: string, phoneNumber: string) => void;
}

export function RecentPackages({ onBuyAgain }: RecentPackagesProps) {
  const { user } = useAuth();
  const [reminders, setReminders] = useState<Record<string, boolean>>(() => {
    // Load saved reminders from localStorage
    const saved = localStorage.getItem('package-reminders');
    return saved ? JSON.parse(saved) : {};
  });

  const { data: recentPackages, isLoading } = useQuery({
    queryKey: ['recent-packages', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('recharges')
        .select(`
          id,
          phone_number,
          amount,
          status,
          created_at,
          package:packages(id, name, data_mb, minutes, sms_count, validity_days, base_price, profit_margin),
          network:networks(id, name, code)
        `)
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return data as RecentPackage[];
    },
    enabled: !!user,
  });

  const handleSetReminder = (packageId: string, packageName: string) => {
    const newReminders = { ...reminders, [packageId]: !reminders[packageId] };
    setReminders(newReminders);
    localStorage.setItem('package-reminders', JSON.stringify(newReminders));
    
    if (newReminders[packageId]) {
      toast.success(`Reminder set for "${packageName}"`, {
        description: "We'll notify you when it's time to renew"
      });
    } else {
      toast.info(`Reminder removed for "${packageName}"`);
    }
  };

  const formatData = (mb: number | null) => {
    if (!mb) return null;
    if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
    return `${mb} MB`;
  };

  const getNetworkColor = (code: string) => {
    switch (code?.toLowerCase()) {
      case 'jazz': return 'bg-red-500';
      case 'telenor': return 'bg-blue-500';
      case 'zong': return 'bg-green-500';
      case 'ufone': return 'bg-orange-500';
      default: return 'bg-primary';
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>Please login to see your recent packages</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-[hsl(142,70%,40%)]" />
      </div>
    );
  }

  if (!recentPackages || recentPackages.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No recent packages yet</p>
        <p className="text-sm">Your purchased packages will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {recentPackages.map((recharge) => {
        const pkg = recharge.package;
        const network = recharge.network;
        const hasReminder = reminders[recharge.id];

        return (
          <div
            key={recharge.id}
            className="bg-white dark:bg-card rounded-xl border shadow-sm overflow-hidden"
          >
            {/* Header with network */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold",
                  getNetworkColor(network?.code || '')
                )}>
                  {network?.code?.slice(0, 2).toUpperCase() || 'NA'}
                </div>
                <div>
                  <span className="font-medium text-sm">{network?.name || 'Unknown'}</span>
                  <p className="text-xs text-muted-foreground">{recharge.phone_number}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-muted-foreground">
                  {format(new Date(recharge.created_at), 'dd MMM yyyy')}
                </span>
                <div className="flex items-center gap-1 text-green-600 text-xs">
                  <Check className="h-3 w-3" />
                  Completed
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">
                    {pkg?.name || 'Unknown Package'}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-1 text-xs text-muted-foreground">
                    {pkg?.data_mb && (
                      <span className="bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">
                        {formatData(pkg.data_mb)}
                      </span>
                    )}
                    {pkg?.minutes && (
                      <span className="bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded">
                        {pkg.minutes} Mins
                      </span>
                    )}
                    {pkg?.sms_count && (
                      <span className="bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded">
                        {pkg.sms_count} SMS
                      </span>
                    )}
                    {pkg?.validity_days && (
                      <span className="bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded">
                        {pkg.validity_days} Days
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-[hsl(142,70%,40%)]">
                    Rs. {recharge.amount.toFixed(0)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <Button
                  onClick={() => pkg && onBuyAgain(pkg.id, recharge.phone_number)}
                  className="flex-1 bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)]"
                  disabled={!pkg}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Buy Again
                </Button>
                <Button
                  onClick={() => handleSetReminder(recharge.id, pkg?.name || 'Package')}
                  variant={hasReminder ? "secondary" : "outline"}
                  className={cn(
                    "flex-1",
                    hasReminder && "bg-amber-100 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200"
                  )}
                >
                  <Bell className={cn("h-4 w-4 mr-2", hasReminder && "fill-current")} />
                  {hasReminder ? "Reminder Set" : "Set Reminder"}
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
