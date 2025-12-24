import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Wifi,
  MessageSquare,
  Phone,
  Zap,
  Clock,
  ArrowRight,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "daily" | "weekly" | "monthly" | "hybrid";

type PackageRow = {
  id: string;
  name: string;
  base_price: number;
  data_mb: number | null;
  minutes: number | null;
  sms_count: number | null;
  validity_days: number | null;
  category: string;
  type: string;
  networks?: { name: string; code: string } | null;
};

type PackageUI = {
  id: string;
  name: string;
  networkName: string;
  networkCode: string;
  price: number;
  data: string;
  minutes: string;
  sms: string;
  validity: string;
};

const packageCategories: Array<{ id: TabId; label: string; icon: typeof Clock }> = [
  { id: "daily", label: "Daily", icon: Clock },
  { id: "weekly", label: "Weekly", icon: Clock },
  { id: "monthly", label: "Monthly", icon: Clock },
  { id: "hybrid", label: "Hybrid", icon: Zap },
];

const networkColors: Record<string, string> = {
  jazz: "bg-network-jazz",
  zong: "bg-network-zong",
  telenor: "bg-network-telenor",
  ufone: "bg-network-ufone",
};

const formatData = (mb?: number | null) => {
  const value = mb ?? 0;
  if (value <= 0) return "0 MB";
  if (value >= 1024) return `${(value / 1024).toFixed(value % 1024 === 0 ? 0 : 1)} GB`;
  return `${value} MB`;
};

const formatValidity = (days?: number | null) => {
  const d = days ?? 0;
  if (d <= 0) return "-";
  if (d === 1) return "1 Day";
  return `${d} Days`;
};

export function PackagesSection() {
  const [selectedTab, setSelectedTab] = useState<TabId>("weekly");

  const {
    data: dbPackages,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["home-packages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("packages")
        .select(
          "id, name, base_price, data_mb, minutes, sms_count, validity_days, category, type, networks(name, code)"
        )
        .eq("is_active", true)
        .eq("is_official", true)
        .order("base_price")
        .limit(300);

      if (error) throw error;
      return (data ?? []) as PackageRow[];
    },
  });

  const packagesByTab = useMemo(() => {
    const empty: Record<TabId, PackageUI[]> = {
      daily: [],
      weekly: [],
      monthly: [],
      hybrid: [],
    };

    if (!dbPackages?.length) return empty;

    const toUI = (row: PackageRow): PackageUI => {
      const networkName = row.networks?.name ?? "Network";
      const networkCode = (row.networks?.code ?? "").toLowerCase();

      return {
        id: row.id,
        name: row.name,
        networkName,
        networkCode,
        price: Number(row.base_price),
        data: formatData(row.data_mb),
        minutes: String(row.minutes ?? 0),
        sms: String(row.sms_count ?? 0),
        validity: formatValidity(row.validity_days),
      };
    };

    for (const row of dbPackages) {
      if (row.type === "hybrid") {
        empty.hybrid.push(toUI(row));
        continue;
      }

      if (row.category === "daily") empty.daily.push(toUI(row));
      if (row.category === "weekly") empty.weekly.push(toUI(row));
      if (row.category === "monthly") empty.monthly.push(toUI(row));
    }

    // Keep homepage tidy
    (Object.keys(empty) as TabId[]).forEach((key) => {
      empty[key] = empty[key].slice(0, 6);
    });

    return empty;
  }, [dbPackages]);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Star className="h-3 w-3 mr-1" />
            Best Packages
          </Badge>
          <h2 className="text-3xl font-bold mb-4">Browse Data & Call Packages</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from hundreds of packages across all networks. Daily, weekly, monthly, or
            hybrid bundles available.
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as TabId)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-8 h-12">
            {packageCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{cat.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {packageCategories.map((cat) => {
            const pkgs = packagesByTab[cat.id] ?? [];

            return (
              <TabsContent key={cat.id} value={cat.id}>
                {isLoading ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Card key={i} variant="elevated" className="p-6">
                        <div className="h-5 w-2/3 bg-muted rounded animate-pulse" />
                        <div className="mt-3 h-4 w-1/3 bg-muted rounded animate-pulse" />
                        <div className="mt-6 h-20 bg-muted rounded animate-pulse" />
                        <div className="mt-6 h-10 bg-muted rounded animate-pulse" />
                      </Card>
                    ))}
                  </div>
                ) : error ? (
                  <Card variant="elevated" className="p-6 text-center">
                    <p className="text-sm text-destructive">Packages load nahi ho rahe. Please refresh.</p>
                  </Card>
                ) : pkgs.length === 0 ? (
                  <Card variant="elevated" className="p-6 text-center">
                    <p className="text-sm text-muted-foreground">Is category mein abhi packages nahi hain.</p>
                  </Card>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {pkgs.map((pkg, index) => {
                      const popular = index === 0;
                      const dotClass = networkColors[pkg.networkCode] ?? "bg-muted";

                      return (
                        <Card
                          key={pkg.id}
                          variant="elevated"
                          className={cn(
                            "p-6 relative animate-scale-in",
                            popular && "border-primary ring-2 ring-primary/20"
                          )}
                          style={{ animationDelay: `${index * 0.08}s` }}
                        >
                          {popular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                              <Badge className="bg-primary text-primary-foreground">
                                <Star className="h-3 w-3 mr-1" />
                                Most Popular
                              </Badge>
                            </div>
                          )}

                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">{pkg.name}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                <div className={cn("h-3 w-3 rounded-full", dotClass)} />
                                <span className="text-sm text-muted-foreground">{pkg.networkName}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-primary">Rs. {pkg.price}</div>
                              <div className="text-xs text-muted-foreground">{pkg.validity}</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 py-4 border-y">
                            <div className="text-center">
                              <Wifi className="h-5 w-5 mx-auto text-primary mb-1" />
                              <div className="font-semibold">{pkg.data}</div>
                              <div className="text-xs text-muted-foreground">Data</div>
                            </div>
                            <div className="text-center">
                              <Phone className="h-5 w-5 mx-auto text-success mb-1" />
                              <div className="font-semibold">{pkg.minutes}</div>
                              <div className="text-xs text-muted-foreground">Minutes</div>
                            </div>
                            <div className="text-center">
                              <MessageSquare className="h-5 w-5 mx-auto text-accent mb-1" />
                              <div className="font-semibold">{pkg.sms}</div>
                              <div className="text-xs text-muted-foreground">SMS</div>
                            </div>
                          </div>

                          <Button variant={popular ? "hero" : "outline"} className="w-full mt-4 group">
                            Subscribe Now
                            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>

        <div className="text-center mt-8">
          <Link to="/recharge">
            <Button variant="link" className="text-primary">
              View All Packages
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
