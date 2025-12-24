import { Button } from "@/components/ui/button";
import { Smartphone, Download } from "lucide-react";

export function AppDownloadSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
      <div className="container">
        <div className="bg-gradient-to-br from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] rounded-3xl p-8 lg:p-12 overflow-hidden relative">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-white space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Top-up wherever, whenever
              </h2>
              <p className="text-white/80 text-lg">
                Get the App for the fastest, easiest way to top-up any phone. Available on iOS and Android.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-[hsl(195,100%,30%)] hover:bg-white/90 rounded-xl h-14 px-6"
                >
                  <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 12.5c0-1.58-.79-2.98-2-3.82V6.5a2 2 0 00-2-2h-3a2 2 0 00-2 2v2.18c-1.21.84-2 2.24-2 3.82 0 2.5 2 4.5 4.5 4.5s4.5-2 4.5-4.5z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Download on</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </Button>
                
                <Button 
                  size="lg" 
                  className="bg-white text-[hsl(195,100%,30%)] hover:bg-white/90 rounded-xl h-14 px-6"
                >
                  <svg className="h-6 w-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-80">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </Button>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Phone mockup */}
                <div className="w-64 h-[500px] bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-[hsl(195,100%,35%)] to-[hsl(195,100%,25%)] rounded-[2.5rem] flex items-center justify-center">
                    <div className="text-center text-white">
                      <Smartphone className="h-16 w-16 mx-auto mb-4" />
                      <p className="font-bold text-lg">Azmat's</p>
                      <p className="text-sm opacity-80">Recharge Hub</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -left-8 bg-white rounded-xl p-3 shadow-lg animate-bounce">
                  <div className="text-xs font-bold text-green-600">✓ Sent in 3s</div>
                </div>
                <div className="absolute -bottom-4 -right-8 bg-white rounded-xl p-3 shadow-lg animate-bounce" style={{ animationDelay: "0.5s" }}>
                  <div className="text-xs font-bold text-primary">Rs. 500</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
