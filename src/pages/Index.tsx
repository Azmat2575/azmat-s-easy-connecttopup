import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { QuickTopupSection } from "@/components/home/QuickTopupSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { NetworksSection } from "@/components/home/NetworksSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { MoneyTransferSection } from "@/components/home/MoneyTransferSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { AppDownloadSection } from "@/components/home/AppDownloadSection";
import { FAQSection } from "@/components/home/FAQSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">
        <QuickTopupSection />
        <ServicesGrid />
        <NetworksSection />
        <PackagesSection />
        <MoneyTransferSection />
        <FeaturesSection />
        <AppDownloadSection />
        <FAQSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default Index;
