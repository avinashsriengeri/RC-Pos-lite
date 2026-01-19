export default function HardwareCompatibility() {
  const hardwareList = [
    {
      name: "Barcode Scanners",
      description: "1D & 2D barcode support",
      features: ["Wired USB scanners", "Wireless Bluetooth scanners", "Handheld and presentation models", "QR code reading"],
      icon: "📷"
    },
    {
      name: "Receipt Printers",
      description: "Thermal & impact printers",
      features: ["Gprinter, Epson, Xprinter", "Star Micronics, Bixolon", "80mm and 83mm paper support", "USB, Serial, Ethernet, Bluetooth"],
      icon: "🖨️"
    },
    {
      name: "Label Printers",
      description: "Professional label printing",
      features: ["Zebra ZD series", "Godex printers", "TSC label printers", "Custom label templates"],
      icon: "🏷️"
    },
    {
      name: "Cash Drawers",
      description: "Secure cash management",
      features: ["RJ11/RJ12 kick interface", "USB-triggered drawers", "5-bill and 8-coin compartments", "Auto-open on sale"],
      icon: "💵"
    },
    {
      name: "Fingerprint Login",
      description: "Biometric authentication",
      features: ["Digital Persona readers", "Quick staff login", "Enhanced security", "Eliminates PIN sharing"],
      icon: "👆"
    },
    {
      name: "Weighing Scales",
      description: "Integrated weight-based billing",
      features: ["RS232/USB scales", "Auto weight capture", "Label printing support", "Price per kg/lb calculation"],
      icon: "⚖️"
    }
  ];

  return (
    <section className="py-16 relative">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Hardware Compatibility</span>
            </h2>
            <p className="text-xl text-gray-600">
              Plug-and-play integration with industry-standard POS hardware
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hardwareList.map((hardware, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover-gradient-shadow transition-all">
                <div className="text-5xl mb-4">{hardware.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{hardware.name}</h3>
                <p className="text-gray-600 mb-3">{hardware.description}</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  {hardware.features.map((feature, fidx) => (
                    <li key={fidx}>• {feature}</li>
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








