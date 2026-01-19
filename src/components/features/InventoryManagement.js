export default function InventoryManagement() {
  const features = [
    {
      title: "Multi-Store Tracking",
      description: "Monitor inventory across all locations from a single dashboard. Real-time visibility into stock levels at every store.",
      icon: "📊"
    },
    {
      title: "Stock In/Out Monitoring",
      description: "Track every item movement with detailed logs. Purchase orders, returns, damages, and adjustments all recorded.",
      icon: "📦"
    },
    {
      title: "Barcode Scanning",
      description: "Support for 1D and 2D barcodes. Instant product lookup and faster checkout processing.",
      icon: "📷"
    },
    {
      title: "Discount Handling",
      description: "Flexible discount structures: item-level, category-wide, or transaction-based. Automatic promotional pricing.",
      icon: "🏷️"
    },
    {
      title: "Re-Order Level (ROL)",
      description: "Automated low-stock alerts. Set minimum thresholds and receive notifications when reordering is needed.",
      icon: "🔔"
    },
    {
      title: "Bill of Materials (BOM)",
      description: "Recipe and assembly management for manufacturing or food preparation. Component tracking and costing.",
      icon: "📋"
    },
    {
      title: "Group-Wise Reports",
      description: "Analyze inventory performance by category, supplier, or custom groupings. Identify top and underperforming items.",
      icon: "📈"
    },
    {
      title: "Item-Wise Tracking",
      description: "Individual product history including sales velocity, profit margins, and seasonal trends.",
      icon: "🔍"
    },
    {
      title: "Zero Stock Reports",
      description: "Instant visibility into out-of-stock items. Prevent lost sales with proactive restocking.",
      icon: "⚠️"
    }
  ];

  return (
    <section className="py-16 relative">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Inventory Management</span>
            </h2>
            <p className="text-xl text-gray-600">
              Real-time stock control with powerful tracking and reporting capabilities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover-gradient-shadow transition-all duration-300 border border-gray-100">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}








