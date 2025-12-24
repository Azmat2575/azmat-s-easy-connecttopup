import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const networks = [
  {
    id: "jazz",
    name: "Jazz / Warid",
    tagline: "Pakistan's #1 Network",
    color: "bg-network-jazz",
    features: ["Super 4G", "Jazz Cash", "Lowest Rates"],
    popular: ["Weekly Mega", "Monthly Supreme", "Jazz World"],
  },
  {
    id: "zong",
    name: "Zong",
    tagline: "4G Pioneer",
    color: "bg-network-zong",
    features: ["4G Coverage", "My Zong App", "Best Data"],
    popular: ["Free Basic", "Sasta Package", "Monthly Max"],
  },
  {
    id: "telenor",
    name: "Telenor",
    tagline: "Easy Communication",
    color: "bg-network-telenor",
    features: ["Easypaisa", "Smart Offers", "Reliable Network"],
    popular: ["Weekly Plus", "Monthly Value", "Super Card"],
  },
  {
    id: "ufone",
    name: "Ufone",
    tagline: "It's All About U",
    color: "bg-network-ufone",
    features: ["U-Advance", "Super Calls", "Flexible Plans"],
    popular: ["Super Ghanta", "Weekly Ultra", "Monthly Super"],
  },
];

export function NetworksSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            All Pakistan Networks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Instantly recharge any Pakistani mobile network with automatic detection
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {networks.map((network, index) => (
            <Card
              key={network.id}
              variant="network"
              className="p-6 space-y-4 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Network Icon */}
              <div className="flex items-center gap-3">
                <div className={cn(
                  "h-12 w-12 rounded-xl flex items-center justify-center",
                  network.color
                )}>
                  <span className="text-2xl font-bold text-primary-foreground">
                    {network.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{network.name}</h3>
                  <p className="text-xs text-muted-foreground">{network.tagline}</p>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-2">
                {network.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Popular Packages */}
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-2">Popular Packages:</p>
                <div className="flex flex-wrap gap-1">
                  {network.popular.map((pkg) => (
                    <span
                      key={pkg}
                      className="text-xs bg-secondary px-2 py-1 rounded-md"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="w-full group">
                Recharge Now
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
