"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export default function AdvancedFeatures() {
  const advantages = [
    {
      category: "Speed & Efficiency",
      title: "Keyboard & Touch Enabled",
      description: "Optimized for speed. Use keyboard shortcuts for lightning-fast billing or switch to touch mode for customer-facing displays.",
      src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop&auto=format&q=80"
    },
    {
      category: "Transaction Processing",
      title: "Lightning-Fast Billing",
      description: "Process transactions in seconds. Barcode scanning, quick search, and smart suggestions keep your lines moving.",
      src: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800&h=600&fit=crop&auto=format&q=80"
    },
    {
      category: "Restaurant Solutions",
      title: "Kitchen Display System",
      description: "Multi-printer support for restaurants. Route orders to different kitchen stations automatically.",
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format&q=80"
    },
    {
      category: "Business Analytics",
      title: "Advanced Reporting",
      description: "Comprehensive business insights. Track every metric that matters from sales trends to employee performance.",
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&auto=format&q=80"
    },
    {
      category: "Security",
      title: "Secure Role Permissions",
      description: "Granular access control. Define exactly what each user can see and do, protecting sensitive business data.",
      src: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=600&fit=crop&auto=format&q=80"
    },
    {
      category: "Multi-Store",
      title: "Multi-Location Ready",
      description: "Central dashboard for all locations. Monitor sales, inventory, and performance across your entire business empire.",
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&auto=format&q=80"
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

