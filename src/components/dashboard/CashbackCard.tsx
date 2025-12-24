import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Gift, ChevronRight } from "lucide-react";

export function CashbackCard() {
  const cashbackEarned = 125;
  const targetCashback = 500;
  const progress = (cashbackEarned / targetCashback) * 100;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-success/10">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <h3 className="font-semibold">Cashback</h3>
        </div>
        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
          5% Active
        </Badge>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">This Month</span>
            <span className="font-semibold text-success">PKR {cashbackEarned}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            PKR {targetCashback - cashbackEarned} more to unlock bonus reward
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-primary" />
              <span className="text-sm">Recharge Cashback</span>
            </div>
            <span className="text-sm font-semibold">5%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-success" />
              <span className="text-sm">Transfer Cashback</span>
            </div>
            <span className="text-sm font-semibold">2%</span>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-1 text-sm text-primary hover:underline">
          View Cashback History
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}