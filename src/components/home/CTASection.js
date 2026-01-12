import Link from "next/link";

export default function CTASection() {
  return (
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
                <span className="text-gradient">Ready to Transform Your Business Operations?</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Join thousands of businesses that trust POSlite for their daily operations. 
                Get started with a free demo and experience the difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                  Request Demo
                </Link>
                <Link href="/pricing" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all border-2 border-gray-200">
                  View Pricing
                </Link>
              </div>
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-2xl">✓</span>
                  <span>On-site installation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-2xl">✓</span>
                  <span>Dedicated support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

