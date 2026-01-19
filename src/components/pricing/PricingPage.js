"use client";

import Link from "next/link";
import { useState } from "react";

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState("RCPOS Offline");

  const plans = [
    {
      id: "rcpos-offline",
      name: "RCPOS Offline",
      tag: "Lifetime License",
      tagColor: "green",
      description: "Once-off purchase solution for businesses that need a standalone POS system without recurring monthly fees. Perfect for offline operations.",
      price: 2999,
      priceLabel: "(once-off)"
    }
  ];

  const planFeatures = {
    "RCPOS Offline": [
      "Lifetime license",
      "No monthly fees",
      "Full offline functionality",
      "Local data storage",
      "Basic reporting",
      "Single location"
    ]
  };

  const customSolutionAddons = [
    "Custom integrations",
    "Dedicated account manager",
    "Priority support 24/7",
    "On-premise deployment option",
    "Custom branding",
    "Advanced reporting"
  ];

  const currentPlan = plans.find(p => p.name === selectedPlan);

  return (
    <div className="pt-20 md:pt-24 min-h-screen bg-gradient-to-b from-gray-50 via-white to-purple-50/30">
      {/* Hero Section */}
      <section className="py-8 md:py-10">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-5xl md:text-6xl font-light mb-4">
              <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-lg text-gray-600 font-light">
              One-time purchase. Lifetime license. No recurring fees.
            </p>
          </div>

          {/* Pricing Card - Single Card Centered */}
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-center mb-8">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className="relative transition-all duration-300 rounded-2xl p-[2px] bg-gradient-full shadow-lg max-w-md w-full"
                >
                  <div className="bg-white rounded-2xl p-8 h-full">
                    {/* Plan Name */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">{plan.name}</h3>
                    
                    {/* Tag */}
                    <div className="flex justify-center mb-4">
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                        plan.tagColor === "green" 
                          ? "bg-green-100 text-green-700" 
                          : plan.tagColor === "purple"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {plan.tag}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 font-light mb-6 leading-relaxed text-center">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="text-center mb-6">
                      <div className="flex items-baseline gap-1 justify-center">
                        <span className="text-4xl font-bold text-gradient">
                          R {plan.price}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {plan.priceLabel}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Choose Plan Button */}
            <div className="text-center mb-12">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center px-8 py-3 text-base"
              >
                Get {currentPlan.name}
              </Link>
            </div>

            {/* Features Section - Single Column Centered */}
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-sm max-w-2xl mx-auto">
              <div className="flex flex-col items-center">
                <h4 className="text-xl font-semibold text-gray-900 mb-6">
                  Features Included
                </h4>
                <div className="space-y-4 w-full max-w-md">
                  {planFeatures[selectedPlan].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center relative">
            {/* Glossy Card with Gradient Border */}
            <div className="relative rounded-3xl p-12 md:p-16 bg-white shadow-2xl border border-gray-200 overflow-hidden group hover:shadow-3xl transition-all duration-300">
              {/* Outer Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-full opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-light mb-6">
                  <span className="text-gradient">Need a Custom Solution?</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Get tailored features, dedicated support, and enterprise-grade solutions designed specifically for your business needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                  <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                    Contact Sales
                  </Link>
                  <Link href="/features" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all border-2 border-gray-200">
                    View All Features
                  </Link>
                </div>
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 text-2xl">✓</span>
                    <span>Flexible deployment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 text-2xl">✓</span>
                    <span>Priority support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

