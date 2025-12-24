import { Card } from "@/components/ui/card";
import { 
  Smartphone, 
  Gift, 
  HandHeart, 
  Receipt, 
  Send,
  QrCode,
  Shield,
  Heart,
  Ticket,
  GraduationCap,
  PiggyBank,
  Banknote,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Smartphone,
    title: "Mobile Recharge",
    description: "Top-up any Pakistani network instantly",
    href: "/recharge",
    gradient: "from-green-500 to-emerald-600",
    popular: true
  },
  {
    icon: QrCode,
    title: "QR Payments",
    description: "Scan & pay at any shop",
    href: "/qr-pay",
    gradient: "from-violet-500 to-purple-600"
  },
  {
    icon: Send,
    title: "Money Transfer",
    description: "Send money to Pakistan",
    href: "/transfer",
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    icon: Receipt,
    title: "Bill Payments",
    description: "Pay utility bills online",
    href: "/bills",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Gift,
    title: "Gift Cards",
    description: "Send digital gift cards",
    href: "/gift-cards",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: PiggyBank,
    title: "Savings",
    description: "Earn daily profit on savings",
    href: "/savings",
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    icon: Banknote,
    title: "Micro Loans",
    description: "Quick cash when you need",
    href: "/loans",
    gradient: "from-amber-500 to-yellow-500"
  },
  {
    icon: Shield,
    title: "Insurance",
    description: "Protect what matters most",
    href: "/insurance",
    gradient: "from-emerald-500 to-green-600"
  },
  {
    icon: Heart,
    title: "Donations",
    description: "Zakat, Sadaqah & charity",
    href: "/donations",
    gradient: "from-red-500 to-pink-500"
  },
  {
    icon: Ticket,
    title: "Tickets",
    description: "Bus, movies & events",
    href: "/tickets",
    gradient: "from-indigo-500 to-blue-500"
  },
  {
    icon: GraduationCap,
    title: "Education Fees",
    description: "School & university fees",
    href: "/education",
    gradient: "from-purple-500 to-violet-500"
  },
  {
    icon: HandHeart,
    title: "Request Top-up",
    description: "Ask friends for recharge",
    href: "/request",
    gradient: "from-cyan-500 to-teal-500"
  }
];

export function ServicesGrid() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Everything you need in one place
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From mobile recharge to gift cards, we've got you covered with fast and secure services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.title} to={service.href}>
                <Card className="relative overflow-hidden p-6 h-full hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/20">
                  {service.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        Popular
                      </span>
                    </div>
                  )}
                  
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br",
                    service.gradient
                  )}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>

                  <div className="flex items-center text-primary font-medium">
                    Learn more
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
