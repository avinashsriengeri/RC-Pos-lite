"use client";

import { useState } from "react";
import PricingHero from "@/components/pricing/PricingHero";
import PricingCards from "@/components/pricing/PricingCards";
import PricingCTA from "@/components/pricing/PricingCTA";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  return (
    <div className="relative pt-32 pb-20">
      <PricingHero onBillingChange={setBillingCycle} />
      <PricingCards billingCycle={billingCycle} />
      <PricingCTA />
    </div>
  );
}
