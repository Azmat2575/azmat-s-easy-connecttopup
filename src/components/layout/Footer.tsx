import { Link } from "react-router-dom";
import { 
  Wallet, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram,
  MessageCircle
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Wallet className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">
                  Azmat's
                </span>
                <span className="text-xs font-medium leading-tight text-primary-glow">
                  Recharge Hub
                </span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/70 max-w-xs">
              Your trusted partner for mobile recharge and money transfers between Saudi Arabia and Pakistan.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/recharge" className="hover:text-primary-foreground transition-colors">Mobile Recharge</Link></li>
              <li><Link to="/transfer" className="hover:text-primary-foreground transition-colors">Money Transfer</Link></li>
              <li><Link to="/packages" className="hover:text-primary-foreground transition-colors">Data Packages</Link></li>
              <li><Link to="/history" className="hover:text-primary-foreground transition-colors">Transaction History</Link></li>
            </ul>
          </div>

          {/* Networks */}
          <div className="space-y-4">
            <h4 className="font-semibold">Supported Networks</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Jazz / Warid</li>
              <li>Zong</li>
              <li>Telenor</li>
              <li>Ufone</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                support@azmatrecharge.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +92 300 1234567
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Riyadh, Saudi Arabia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <p>© 2024 Azmat's Recharge Hub. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
