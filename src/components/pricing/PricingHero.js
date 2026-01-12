"use client";

import { useState } from "react";

export default function PricingHero({ onBillingChange }) {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const handleChange = (cycle) => {
    setBillingCycle(cycle);
    onBillingChange(cycle);
  };

  return (
    <section className="container-custom mb-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-medium mb-6">
          <span className="text-gradient">Pricing</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          One plan with everything you need to run your retail business efficiently.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="inline-flex items-center bg-gray-100 rounded-full p-1 border border-gray-200">
          <button
            onClick={() => handleChange("monthly")}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              billingCycle === "monthly"
                ? "bg-white text-gray-900 shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => handleChange("yearly")}
            className={`px-6 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
              billingCycle === "yearly"
                ? "bg-white text-gray-900 shadow-md"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Yearly
           
          </button>
        </div>
      </div>
    </section>
  );
}


