import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  Send, 
  CheckCircle2, 
  Clock, 
  XCircle,
  ChevronRight 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const statusConfig = {
  completed: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
  pending: { icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  failed: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
};

export function RecentTransactions() {
  const { user } = useAuth();

  const { data: transactions, isLoading } = useQuery({
    queryKey: ['recent-transactions', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(5);
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Recent Transactions</h3>
        <Link to="/history">
          <Button variant="ghost" size="sm">
            View All
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-secondary/50 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : transactions && transactions.length > 0 ? (
        <div className="space-y-3">
          {transactions.map((txn) => {
            const status = (txn.status as keyof typeof statusConfig) || 'pending';
            const StatusIcon = statusConfig[status]?.icon || Clock;
            const statusColor = statusConfig[status]?.color || 'text-muted-foreground';
            const statusBg = statusConfig[status]?.bg || 'bg-muted';

            return (
              <div
                key={txn.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  txn.type === "recharge" ? "bg-primary/10" : "bg-success/10"
                )}>
                  {txn.type === "recharge" ? (
                    <Smartphone className="h-5 w-5 text-primary" />
                  ) : (
                    <Send className="h-5 w-5 text-success" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate capitalize">{txn.type}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(txn.created_at || '')}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold">
                    {txn.currency} {Number(txn.amount).toLocaleString()}
                  </p>
                  <Badge variant="secondary" className={cn("text-xs", statusBg, statusColor)}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {txn.status}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Smartphone className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No transactions yet</p>
          <Link to="/recharge">
            <Button variant="link" size="sm">Make your first recharge</Button>
          </Link>
        </div>
      )}
    </Card>
  );
}