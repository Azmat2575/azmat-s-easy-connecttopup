import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Smartphone, 
  Wallet, 
  Receipt, 
  MoreHorizontal 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Smartphone, label: "Recharge", href: "/recharge" },
  { icon: Wallet, label: "Dashboard", href: "/dashboard", requireAuth: true },
  { icon: Receipt, label: "Bills", href: "/bills" },
  { icon: MoreHorizontal, label: "More", href: "/earn" },
];

export function MobileBottomNav() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          // Skip dashboard if not authenticated
          if (item.requireAuth && !user) {
            return (
              <Link
                key={item.label}
                to="/auth"
                className="flex flex-col items-center gap-1 px-3 py-2 text-muted-foreground"
              >
                <item.icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">Login</span>
              </Link>
            );
          }

          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
