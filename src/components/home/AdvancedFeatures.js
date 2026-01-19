"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export default function AdvancedFeatures() {
  const advantages = [
    {
      category: "Speed & Efficiency",
      title: "Keyboard & Touch Enabled",
      description: "Optimized for speed. Use keyboard shortcuts for lightning-fast billing or switch to touch mode for customer-facing displays.",
      src: "/proffsional choice/proffsional choice/keyboard touch.webp",
      imageScale: "scale-100" // Zoom in this image
    },
    {
      category: "Transaction Processing",
      title: "Lightning-Fast Billing",
      description: "Process transactions in seconds. Barcode scanning, quick search, and smart suggestions keep your lines moving.",
      src: "/proffsional choice/proffsional choice/lightfast.webp"
    },
    {
      category: "Restaurant Solutions",
      title: "Kitchen Display System",
      description: "Multi-printer support for restaurants. Route orders to different kitchen stations automatically.",
      src: "/proffsional choice/proffsional choice/kitchendisplay.webp"
    },
    {
      category: "Business Analytics",
      title: "Advanced Reporting",
      description: "Comprehensive business insights. Track every metric that matters from sales trends to employee performance.",
      src: "/proffsional choice/proffsional choice/advancereporting.webp"
    },
    {
      category: "Security",
      title: "Secure Role Permissions",
      description: "Granular access control. Define exactly what each user can see and do, protecting sensitive business data.",
      src: "/proffsional choice/proffsional choice/securerole.webp"
    },
    {
      category: "Multi-Store",
      title: "Multi-Location Ready",
      description: "Central dashboard for all locations. Monitor sales, inventory, and performance across your entire business empire.",
      src: "/proffsional choice/proffsional choice/multilocationa.webp"
    }
  ];

  const cards = advantages.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <section className="py-20 relative">
      <div className="container-custom">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            <span className="text-gradient">The Professional Choice</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced features that set us apart from basic POS systems
          </p>
        </div>
        <Carousel items={cards} />
      </div>
    </section>
  );
}

