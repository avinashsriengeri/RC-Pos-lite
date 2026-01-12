"use client";

import { useState } from "react";
import Link from "next/link";

export default function PricingCards({ billingCycle = "monthly" }) {
  const [selectedPlan, setSelectedPlan] = useState("RC Smart Retail");

  const plans = [
    {
      name: "RC Smart Retail",
      badge: "Most Popular",
      monthlyPrice: 999,
      description: "Comprehensive retail management solution with advanced inventory, supplier management, and multi-store capabilities for growing retail businesses."
    },
    {
      name: "Pro Plan",
      badge: "For Growing Teams",
      monthlyPrice: 1499,
      description: "Enhanced features for expanding businesses including advanced analytics, priority support, and custom reporting capabilities."
    },
    {
      name: "Enterprise",
      badge: "Unlimited Scale",
      monthlyPrice: 2999,
      description: "Complete solution for large enterprises with unlimited users, advanced integrations, dedicated support, and custom development options."
    }
  ];

  const getPrice = (monthlyPrice) => {
    if (billingCycle === "yearly") {
      return Math.round(monthlyPrice * 0.8); // 20% off
    }
    return monthlyPrice;
  };

  const getYearlySavings = (monthlyPrice) => {
    return Math.round(monthlyPrice * 12 * 0.2);
  };

  return (
    <section className="container-custom mb-20">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 max-w-6xl mx-auto mb-8">
        {/* Left Side - Pricing Cards */}
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              onClick={() => setSelectedPlan(plan.name)}
              className={`group relative rounded-2xl transition-all duration-300 cursor-pointer ${
                selectedPlan === plan.name
                  ? "bg-gradient-full p-[2px] shadow-2xl"
                  : "bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl"
              }`}
            >
              <div className="bg-white rounded-xl p-6 h-full">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                      selectedPlan === plan.name
                        ? "text-purple-600 bg-purple-50"
                        : "text-gray-600 bg-gray-100"
                    }`}>
                      {plan.badge}
                    </span>
                  </div>
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedPlan === plan.name
                      ? "border-purple-500 bg-purple-500"
                      : "border-gray-300 group-hover:border-purple-500"
                  }`}>
                    {selectedPlan === plan.name && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="white" className="w-4 h-4">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="text-right">
                  <div className={`text-4xl font-bold ${
                    selectedPlan === plan.name ? "text-gradient" : "text-gray-900"
                  }`}>
                    R {getPrice(plan.monthlyPrice)}
                    <span className="text-xl text-gray-600 font-normal">/month</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {billingCycle === "yearly" 
                      ? `Billed yearly (Save R ${getYearlySavings(plan.monthlyPrice)}/year)` 
                      : "Billed monthly"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side - Features List */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Includes:</h3>
          
          {/* RC Smart Retail Features */}
          <div className="mb-8">
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Advanced inventory</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Supplier management</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Purchase orders</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Barcode scanning</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Multi-store management</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Employee management</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
            </ul>
          </div>

          {/* Custom Solution Features */}
          <div className="pt-6 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-4">Custom Solution</h4>
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Custom integrations</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Dedicated account manager</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">Priority support 24/7</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-700">On-premise deployment option</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-purple-500">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Choose Plan Button */}
      <div className="max-w-6xl mx-auto">
        <Link href="/login" className="btn-primary text-lg px-12 py-4 inline-block">
          Choose Plan: {selectedPlan}
        </Link>
      </div>
    </section>
  );
}

