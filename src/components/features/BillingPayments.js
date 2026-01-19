export default function BillingPayments() {
  const features = [
    {
      title: "Multiple Payment Methods",
      items: ["Cash payments with change calculation", "Credit/Debit card integration", "Credit account billing", "Gift card redemption", "Apple Pay & digital wallets", "Split payments across methods"],
      icon: "💳"
    },
    {
      title: "Tax Automation",
      items: ["Automatic tax calculation per item", "Multiple tax rates and categories", "Tax-inclusive or exclusive pricing", "Tax reports for compliance", "Region-specific tax rules", "Tax exemption handling"],
      icon: "🧾"
    },
    {
      title: "Discounts & Promotions",
      items: ["Percentage or fixed amount discounts", "Item-level or bill-level reductions", "Promotional campaigns with dates", "Coupon code redemption", "Buy X Get Y free offers", "Manager approval for high discounts"],
      icon: "💰"
    },
    {
      title: "Sale Management",
      items: ["Transaction cancellation with reason", "Full or partial refunds", "Exchange processing", "Void transaction logging", "Manager approval workflows", "Refund reporting and tracking"],
      icon: "🔄"
    },
    {
      title: "Invoice Customization",
      items: ["Editable invoice status fields", "Unpaid, Unconfirmed, Pending states", "Custom invoice numbering", "Terms and conditions printing", "Logo and business info", "Multi-language support"],
      icon: "📄"
    },
    {
      title: "Receipt Options",
      items: ["Digital receipts via email/SMS", "Thermal printing (80mm/83mm)", "A4 format for formal invoices", "Custom receipt templates", "QR codes for digital receipts", "Print preview before printing"],
      icon: "🖨️"
    }
  ];

  return (
    <section className="py-16 relative">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Billing & Payments</span>
            </h2>
            <p className="text-xl text-gray-600">
              Flexible payment processing with complete transaction control
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover-gradient-shadow transition-all duration-300 border border-gray-100">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <ul className="space-y-2">
                  {feature.items.map((item, iidx) => (
                    <li key={iidx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}








