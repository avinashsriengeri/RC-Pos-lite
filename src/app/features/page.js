import FeaturesBentoGrid from "@/components/features/FeaturesBentoGrid";

export const metadata = {
  title: "Features - Complete POS Solution for Every Business | POSlite",
  description: "Explore POSlite's comprehensive features: inventory management, multi-terminal support, billing & payments, hardware integration, offline capabilities, and advanced reporting.",
};

export default function FeaturesPage() {
  return (
    <div className="relative pt-32 pb-20">
      <FeaturesBentoGrid />
    </div>
  );
}
