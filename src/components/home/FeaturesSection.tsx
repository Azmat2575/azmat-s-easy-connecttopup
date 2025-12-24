import { 
  Zap, 
  Shield, 
  Globe, 
  Smartphone,
  Clock,
  Headphones,
  CreditCard,
  RefreshCw
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Recharge delivered in seconds, 24/7 availability",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Bank-grade encryption with fraud protection",
    color: "bg-success/10 text-success",
  },
  {
    icon: Globe,
    title: "Send Worldwide",
    description: "Recharge Pakistan from anywhere in the world",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Smartphone,
    title: "All Networks",
    description: "Jazz, Zong, Telenor, Ufone - all supported",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round the clock customer assistance",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: CreditCard,
    title: "Multiple Payments",
    description: "Cards, wallets, and bank transfers accepted",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: RefreshCw,
    title: "Auto Recharge",
    description: "Set up recurring recharges for family",
    color: "bg-success/10 text-success",
  },
  {
    icon: Headphones,
    title: "WhatsApp Support",
    description: "Get help via WhatsApp instantly",
    color: "bg-accent/10 text-accent",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Why Choose Azmat's Recharge Hub?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by thousands of users in Saudi Arabia and worldwide 
            for reliable Pakistan mobile recharge
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-6 bg-card rounded-xl border shadow-sm hover:shadow-card transition-all duration-300 animate-slide-up group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
