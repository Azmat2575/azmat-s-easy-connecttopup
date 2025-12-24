import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Smartphone } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
            <Download className="h-4 w-4" />
            Available on Android & iOS
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold">
            Start Sending Money & <br />
            Recharge Today
          </h2>

          <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto">
            Join over 50,000 happy customers. Download our app or use the 
            web platform to recharge any Pakistan mobile instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="xl"
              className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
            >
              <Smartphone className="h-5 w-5 mr-2" />
              Download App
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              Recharge Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>

          {/* App Store Badges */}
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <div className="h-12 px-6 bg-primary-foreground/10 backdrop-blur-sm rounded-lg flex items-center gap-2">
              <span className="text-2xl">📱</span>
              <div className="text-left">
                <div className="text-[10px] opacity-70">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </div>
            <div className="h-12 px-6 bg-primary-foreground/10 backdrop-blur-sm rounded-lg flex items-center gap-2">
              <span className="text-2xl">🤖</span>
              <div className="text-left">
                <div className="text-[10px] opacity-70">Get it on</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
