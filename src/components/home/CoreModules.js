"use client";

export default function CoreModules() {
  const modules = [
    {
      title: "Complete License Control",
      description: "Manage your business licensing with advanced control features for multi-store operations and feature activation.",
      features: ["Multi-store licensing", "Feature activation by tier", "Demo mode management", "Easy upgrades"],
      icon: "🔐",
      image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&q=80"
    },
    {
      title: "Smart Inventory",
      description: "Real-time inventory tracking and management across all your locations with automated alerts and synchronization.",
      features: ["Real-time tracking", "Multi-store sync", "Auto alerts", "BOM support"],
      icon: "📦",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80"
    },
    {
      title: "Flexible Billing",
      description: "Complete payment processing system supporting all payment methods with automated tax calculations and promotions.",
      features: ["All payment methods", "Tax automation", "Promotions", "Digital receipts"],
      icon: "💳",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"
    },
    {
      title: "Team Management",
      description: "Comprehensive user management with role-based access control and performance tracking for your entire team.",
      features: ["4-tier user roles", "Access control", "Performance tracking", "Biometric login"],
      icon: "👥",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
    },
    {
      title: "Business Intelligence",
      description: "Powerful analytics and reporting tools to help you make data-driven decisions and track business performance.",
      features: ["Real-time dashboards", "Custom reports", "Multi-format exports", "Trend analysis"],
      icon: "📊",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
      title: "Hardware Ready",
      description: "Seamless integration with all major POS hardware including printers, scanners, and payment terminals.",
      features: ["Plug-and-play setup", "All printer types", "Scanners & scales", "Cash drawers"],
      icon: "🖨️",
      image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80"
    }
  ];

  return (
    <section className="py-20 relative z-10 overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-medium mb-4">
            <span className="text-gradient">Everything You Need In One Platform</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Six powerful modules working together to run your entire business operation
          </p>
        </div>

        <div className="space-y-20">
          {modules.map((module, idx) => {
            const isEven = idx % 2 === 0;
            
            return (
              <div 
                key={idx}
                className={`group relative grid md:grid-cols-2 gap-8 items-center ${
                  isEven ? '' : 'md:direction-rtl'
                }`}
              >
                {/* Image Side */}
                <div className={`relative ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500">
                    <img 
                      src={module.image}
                      alt={module.title}
                      className="w-full h-[300px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -z-10 top-6 -left-6 w-48 h-48 bg-purple-200 rounded-full opacity-15 blur-2xl group-hover:opacity-25 transition-opacity"></div>
                  <div className="absolute -z-10 -bottom-6 -right-6 w-48 h-48 bg-blue-200 rounded-full opacity-15 blur-2xl group-hover:opacity-25 transition-opacity"></div>
                </div>

                {/* Content Side */}
                <div className={`${isEven ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="space-y-5">
                    {/* Title */}
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                      {module.title}
                    </h3>

                    {/* Description */}
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {module.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 pt-2">
                      {module.features.map((feature, fidx) => (
                        <li 
                          key={fidx}
                          className="flex items-start gap-3 transform transition-all duration-300 hover:translate-x-2"
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                            <span className="text-green-600 font-bold text-sm">✓</span>
                          </div>
                          <span className="text-base text-gray-700 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



