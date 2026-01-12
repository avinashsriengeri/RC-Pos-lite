import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import ValuePropositions from "@/components/home/ValuePropositions";
import CoreModules from "@/components/home/CoreModules";
import AdvancedFeatures from "@/components/home/AdvancedFeatures";
import CTASection from "@/components/home/CTASection";

export const metadata = {
  title: "POSlite - Powerful Offline & Online POS Software for Businesses",
  description: "Enterprise-grade POS system with offline-first architecture. Perfect for restaurants, retail stores, and multi-location businesses. Lightning-fast billing, complete hardware integration, works without internet.",
};

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <TrustSection />
      <ValuePropositions />
      <CoreModules />
      <AdvancedFeatures />
      <CTASection />
    </div>
  );
}
