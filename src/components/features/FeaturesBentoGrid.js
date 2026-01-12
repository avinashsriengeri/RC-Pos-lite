import Link from "next/link";

export default function FeaturesBentoGrid() {
  return (
    <section className="container-custom relative">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-60 right-20 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-pink-100 rounded-full opacity-20 blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <div className="text-center mb-20">
        <div className="inline-block mb-4">
         
        </div>
        <h1 className="text-5xl md:text-6xl font-medium mb-6 leading-tight">
          <span className="text-gradient">Comprehensive POS Solutions</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Everything you need to run your business efficiently - from inventory to billing, hardware to analytics
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto mb-20 relative">
        
        {/* Large Feature 1 - Offline Capabilities */}
        <div className="lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:scale-105 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full opacity-20 blur-2xl"></div>
          <div className="relative z-10">
            <div className="mb-5">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" 
                alt="Offline POS System"
                className="w-full h-44 object-cover rounded-2xl shadow-md"
              />
            </div>
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Core Feature
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-gray-900 group-hover:text-gray-900 transition-colors">
              Works Without Internet
            </h2>
            <p className="text-base mb-8 text-gray-600 leading-relaxed">
              Offline-first architecture means your business never stops. Full POS functionality without internet dependency.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-700 text-base">
                <span className="text-green-600 mt-1 font-bold">✓</span>
                <span>Complete billing and inventory offline</span>
              </li>
              <li className="flex items-start gap-3 text-gray-700 text-base">
                <span className="text-green-600 mt-1 font-bold">✓</span>
                <span>LAN-based multi-terminal sync</span>
              </li>
              <li className="flex items-start gap-3 text-gray-700 text-base">
                <span className="text-green-600 mt-1 font-bold">✓</span>
                <span>Independent terminal operation</span>
              </li>
              <li className="flex items-start gap-3 text-gray-700 text-base">
                <span className="text-green-600 mt-1 font-bold">✓</span>
                <span>Auto-sync when connected</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Inventory Management */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-50 to-blue-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80" 
                alt="Inventory Management"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Smart Inventory</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Real-time stock control</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Multi-store tracking</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Stock in out monitoring</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Barcode scanning</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Re-order alerts</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Bill of Materials</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Zero stock reports</span></li>
            </ul>
          </div>
        </div>

        {/* Billing & Payments */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-50 to-purple-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80" 
                alt="Payment Processing"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Flexible Billing</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Complete payment processing</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Multiple payment methods</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Tax automation</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Discounts and promotions</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Gift cards and vouchers</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Digital receipts</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Custom invoicing</span></li>
            </ul>
          </div>
        </div>

        {/* Hardware Compatibility */}
        <div className="lg:col-span-2 bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-105 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full opacity-20 blur-2xl"></div>
          <div className="relative z-10">
            <div className="mb-5">
              <img 
                src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80" 
                alt="POS Hardware"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Hardware Compatible</h3>
            <p className="text-gray-600 mb-5 font-medium">Plug-and-play integration with all major POS hardware</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">Printers</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Thermal printers</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Label printers</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Kitchen display</span></li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">Scanners and More</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Barcode scanners</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Cash drawers</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Weighing scales</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Fingerprint readers</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
                alt="Team Management"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Team Management</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Control and permissions</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>4-tier user roles</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Access control</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Performance tracking</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Biometric login</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Shift management</span></li>
            </ul>
          </div>
        </div>

        {/* License Management */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-50 to-teal-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">License Control</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Flexible licensing options</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Multi-store licensing</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Feature by tier</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Demo mode</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Easy upgrades</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Dealer management</span></li>
            </ul>
          </div>
        </div>

        {/* Reporting & Analytics - Large */}
        <div className="lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-3xl p-10 shadow-lg hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:scale-105 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-100 to-pink-100 rounded-full opacity-20 blur-2xl"></div>
          <div className="relative z-10">
            <div className="mb-6">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" 
                alt="Business Analytics Dashboard"
                className="w-full h-48 object-cover rounded-2xl shadow-md"
              />
            </div>
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">Analytics</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-semibold mb-4 text-gray-900">Business Intelligence</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">Comprehensive reporting and analytics to drive data-informed decisions</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">Time-Based</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Daily reports</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Weekly trends</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Monthly summaries</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Custom ranges</span></li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">User Performance</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Cashier performance</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Sales by user</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Working hours</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Transaction logs</span></li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">Payment Analysis</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Cash vs card</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Digital wallets</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Credit accounts</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Payment trends</span></li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-sm mb-3 text-gray-800">Refunds</h4>
                <ul className="text-xs text-gray-600 space-y-1.5">
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Return tracking</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Void logs</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Pattern detection</span></li>
                  <li className="flex items-start gap-1.5"><span className="text-gray-400">•</span><span>Impact analysis</span></li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2 text-xs flex-wrap">
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 border border-gray-200 shadow-sm">PDF Export</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 border border-gray-200 shadow-sm">Excel Export</span>
              <span className="bg-white px-4 py-2 rounded-full text-gray-700 border border-gray-200 shadow-sm">Email Reports</span>
            </div>
          </div>
        </div>

        {/* Restaurant Features */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-50 to-red-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" 
                alt="Restaurant Management"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Restaurant Features</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">For food service</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Table management</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Kitchen display</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Multi-printer routing</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Food customization</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Order modifications</span></li>
            </ul>
          </div>
        </div>

        {/* Cash Management */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80" 
                alt="Cash Management"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Cash Handling</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Cash management</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Drawer tracking</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Expense logging</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Shift reconciliation</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Petty cash</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Incentive tracking</span></li>
            </ul>
          </div>
        </div>

        {/* Advanced Features */}
        <div className="lg:col-span-2 bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-105 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-20 blur-2xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Advanced Capabilities</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Enterprise features</p>
            <div className="grid grid-cols-2 gap-4">
              <ul className="space-y-2.5 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Keyboard and touch enabled</span></li>
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Lightning-fast billing</span></li>
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Multi-location ready</span></li>
              </ul>
              <ul className="space-y-2.5 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Customer loyalty programs</span></li>
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Supplier management</span></li>
                <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Purchase orders</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Customer Data */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <div className="mb-4">
              <img 
                src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&q=80" 
                alt="Customer Management"
                className="w-full h-32 object-cover rounded-xl shadow-sm"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Customer Data</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Centralized information</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Customer database</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Purchase history</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Credit accounts</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Quick lookup</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Loyalty rewards</span></li>
            </ul>
          </div>
        </div>

        {/* Windows Compatible */}
        <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] hover:-translate-y-2 hover:scale-110 hover:z-50 transition-all duration-500 border border-gray-200 group cursor-pointer relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-full opacity-40 blur-xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">Windows Ready</h3>
            <p className="text-sm text-gray-500 mb-5 font-medium">Platform compatibility</p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Windows 7, 8, 10, 11</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>32-bit and 64-bit</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Low system requirements</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Quick installation</span></li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">•</span><span>Auto updates</span></li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-200 relative overflow-hidden group hover:shadow-3xl transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-full opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="inline-block mb-4">
             
            </div>
            <h2 className="text-3xl md:text-4xl font-medium mb-4">
              <span className="text-gradient">Ready to Experience All These Features?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Get started with a free demo and see how POSlite can transform your business operations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-lg px-8 py-4 flex items-center justify-center">
                Request Demo
              </Link>
              <Link href="/pricing" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all border-2 border-gray-300 flex items-center justify-center shadow-sm">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

