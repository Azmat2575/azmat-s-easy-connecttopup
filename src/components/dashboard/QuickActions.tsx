import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  Send, 
  History, 
  QrCode, 
  Receipt, 
  Users,
  Wifi,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const actions = [
  { icon: Smartphone, label: "Recharge", href: "/recharge", color: "bg-primary/10 text-primary" },
  { icon: Send, label: "Transfer", href: "/transfer", color: "bg-success/10 text-success" },
  { icon: History, label: "History", href: "/history", color: "bg-accent/10 text-accent" },
  { icon: QrCode, label: "Scan & Pay", href: "#", color: "bg-warning/10 text-warning" },
  { icon: Wifi, label: "Internet", href: "#", color: "bg-network-telenor/10 text-network-telenor" },
  { icon: Zap, label: "Electricity", href: "#", color: "bg-network-ufone/10 text-network-ufone" },
  { icon: Receipt, label: "Bills", href: "#", color: "bg-muted text-muted-foreground" },
  { icon: Users, label: "Referrals", href: "#", color: "bg-primary/10 text-primary" },
];

export function QuickActions() {
  return (
    <Card className="p-6">
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              to={action.href}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-secondary/50 transition-colors group"
            >
              <div className={cn("p-3 rounded-xl transition-transform group-hover:scale-110", action.color)}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-center">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}