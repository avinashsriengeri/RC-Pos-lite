export default function OfflineCapabilities() {
  return (
    <section className="py-16 relative mb-20">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Offline & Network Capabilities</span>
            </h2>
            <p className="text-xl text-gray-600">
              Built for reliability - your business never stops, even when connectivity fails
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-gradient-border p-8 bg-white">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800">Works Without Internet</h3>
              <p className="text-lg text-gray-600 mb-6">
                POSlite is designed with an offline-first architecture. All critical operations - 
                billing, inventory updates, and reporting - run locally without any internet dependency.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Complete POS functionality in offline mode</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Local database ensures zero latency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>No cloud dependency for daily operations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Perfect for areas with unreliable internet</span>
                </li>
              </ul>
            </div>

            <div className="card-gradient-border p-8 bg-white">
              <div className="text-6xl mb-4">🔗</div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800">LAN-Based Multi-Terminal</h3>
              <p className="text-lg text-gray-600 mb-6">
                Connect unlimited terminals via your local network. Real-time synchronization across 
                all counters with no internet required - just your LAN infrastructure.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Unlimited terminals on same network</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Instant inventory sync across counters</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Central server manages all data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Fast LAN speeds for real-time updates</span>
                </li>
              </ul>
            </div>

            <div className="card-gradient-border p-8 bg-white">
              <div className="text-6xl mb-4">🛡️</div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800">Independent Terminal Operation</h3>
              <p className="text-lg text-gray-600 mb-6">
                Each terminal operates autonomously. If your network or server goes down, 
                individual terminals continue processing transactions without interruption.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Keep selling during network outages</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Local data cache on each terminal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Auto-sync when connection restores</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Zero downtime, zero lost sales</span>
                </li>
              </ul>
            </div>

            <div className="card-gradient-border p-8 bg-white">
              <div className="text-6xl mb-4">🗄️</div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800">Central Server Till Updates</h3>
              <p className="text-lg text-gray-600 mb-6">
                When network connectivity is available, all terminals sync seamlessly with the central 
                server, maintaining a unified view of your business operations.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Automatic background synchronization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Conflict resolution for offline changes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Consolidated reporting across all terminals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Real-time business insights when connected</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">The Bottom Line</h3>
            <p className="text-xl leading-relaxed max-w-3xl mx-auto">
              Internet outages, network failures, or server downtime will never stop your business. 
              POSlite is engineered for maximum uptime and reliability in real-world conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}








