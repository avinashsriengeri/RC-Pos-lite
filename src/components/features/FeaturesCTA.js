import Link from "next/link";

export default function FeaturesCTA() {
  return (
    <section className="py-16 bg-white relative z-10">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience <span className="text-gradient">These Features?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            See POSlite in action with a personalized demo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Request Demo
            </Link>
            <Link href="/pricing" className="btn-secondary text-lg px-8 py-4">
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}








