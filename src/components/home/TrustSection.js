export default function TrustSection() {
  const industries = [
    "Restaurants & Cafés",
    "Retail Stores",
    "Grocery & Supermarkets",
    "Liquor Stores",
    "Bakeries",
    "Automobile Parts",
    "Multi-Store Chains"
  ];

  return (
    <section className="pt-8 pb-12 mt-8 relative z-10">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl font-medium text-gray-800">
            Supported Industries
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 items-center">
          {industries.map((industry, idx) => (
            <div 
              key={idx} 
              className="bg-white px-5 py-2.5 rounded-full border-2 border-gray-200 hover:border-purple-400 hover:shadow-md transition-all duration-300 cursor-default whitespace-nowrap"
            >
              <span className="font-medium text-gray-700">{industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



