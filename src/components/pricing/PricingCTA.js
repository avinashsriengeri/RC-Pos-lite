import Link from "next/link";

export default function PricingCTA() {
  return (
    <section className="py-20 relative">
      <div className="container-custom relative z-10">
        {/* Glossy CTA Card for Custom Solution */}
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl p-10 md:p-12 shadow-2xl border border-gray-200 overflow-hidden group hover:shadow-3xl transition-all duration-300 bg-white">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-full opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
            
            {/* Content */}
            <div className="relative z-10 text-center">
              <div className="inline-block mb-4">
                
              </div>
              <h2 className="text-3xl md:text-4xl font-light mb-4">
                <span className="text-gradient">Need a Custom Solution?</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
                Get tailored features, dedicated support, and enterprise-grade solutions designed specifically for your business needs.
              </p>

              <Link href="/contact" className="btn-primary text-lg px-8 py-4 inline-block">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
