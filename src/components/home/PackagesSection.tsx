import { useState } from "react";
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
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

const packageCategories = [
  { id: "daily", label: "Daily", icon: Clock },
  { id: "weekly", label: "Weekly", icon: Clock },
  { id: "monthly", label: "Monthly", icon: Clock },
  { id: "hybrid", label: "Hybrid", icon: Zap },
];

const packages = {
  daily: [
    {
      id: 1,
      name: "Daily Light",
      network: "Jazz",
      price: 25,
      data: "500 MB",
      minutes: "50",
      sms: "50",
      validity: "1 Day",
      popular: false,
    },
    {
      id: 2,
      name: "Daily Max",
      network: "Zong",
      price: 35,
      data: "1 GB",
      minutes: "100",
      sms: "100",
      validity: "1 Day",
      popular: true,
    },
    {
      id: 3,
      name: "Daily Social",
      network: "Telenor",
      price: 30,
      data: "2 GB",
      minutes: "25",
      sms: "50",
      validity: "1 Day",
      popular: false,
    },
  ],
  weekly: [
    {
      id: 4,
      name: "Weekly Mega",
      network: "Jazz",
      price: 150,
      data: "5 GB",
      minutes: "500",
      sms: "500",
      validity: "7 Days",
      popular: true,
    },
    {
      id: 5,
      name: "Weekly Plus",
      network: "Telenor",
      price: 175,
      data: "7 GB",
      minutes: "700",
      sms: "700",
      validity: "7 Days",
      popular: false,
    },
    {
      id: 6,
      name: "Weekly Ultra",
      network: "Ufone",
      price: 200,
      data: "10 GB",
      minutes: "1000",
      sms: "1000",
      validity: "7 Days",
      popular: false,
    },
  ],
  monthly: [
    {
      id: 7,
      name: "Monthly Supreme",
      network: "Jazz",
      price: 500,
      data: "20 GB",
      minutes: "2000",
      sms: "2000",
      validity: "30 Days",
      popular: true,
    },
    {
      id: 8,
      name: "Monthly Max",
      network: "Zong",
      price: 650,
      data: "30 GB",
      minutes: "3000",
      sms: "3000",
      validity: "30 Days",
      popular: false,
    },
    {
      id: 9,
      name: "Monthly Super",
      network: "Ufone",
      price: 450,
      data: "15 GB",
      minutes: "1500",
      sms: "1500",
      validity: "30 Days",
      popular: false,
    },
  ],
  hybrid: [
    {
      id: 10,
      name: "Hybrid Plus",
      network: "Jazz",
      price: 350,
      data: "8 GB",
      minutes: "800",
      sms: "800",
      validity: "15 Days",
      popular: false,
    },
    {
      id: 11,
      name: "Super Hybrid",
      network: "Telenor",
      price: 400,
      data: "12 GB",
      minutes: "1000",
      sms: "1000",
      validity: "15 Days",
      popular: true,
    },
    {
      id: 12,
      name: "Mega Combo",
      network: "Zong",
      price: 550,
      data: "25 GB",
      minutes: "2500",
      sms: "2500",
      validity: "60 Days",
      popular: false,
    },
  ],
};

const networkColors: Record<string, string> = {
  Jazz: "bg-network-jazz",
  Zong: "bg-network-zong",
  Telenor: "bg-network-telenor",
  Ufone: "bg-network-ufone",
};

export function PackagesSection() {
  const [selectedTab, setSelectedTab] = useState("weekly");

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Star className="h-3 w-3 mr-1" />
            Best Packages
          </Badge>
          <h2 className="text-3xl font-bold mb-4">
            Browse Data & Call Packages
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from hundreds of packages across all networks. 
            Daily, weekly, monthly, or hybrid bundles available.
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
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

          {Object.entries(packages).map(([category, pkgs]) => (
            <TabsContent key={category} value={category}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pkgs.map((pkg, index) => (
                  <Card
                    key={pkg.id}
                    variant="elevated"
                    className={cn(
                      "p-6 relative animate-scale-in",
                      pkg.popular && "border-primary ring-2 ring-primary/20"
                    )}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">
                          <Star className="h-3 w-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{pkg.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={cn(
                            "h-3 w-3 rounded-full",
                            networkColors[pkg.network]
                          )} />
                          <span className="text-sm text-muted-foreground">
                            {pkg.network}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          Rs. {pkg.price}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {pkg.validity}
                        </div>
                      </div>
                    </div>

                    {/* Features */}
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

                    {/* Action */}
                    <Button
                      variant={pkg.popular ? "hero" : "outline"}
                      className="w-full mt-4 group"
                    >
                      Subscribe Now
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-8">
          <Button variant="link" className="text-primary">
            View All Packages
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
