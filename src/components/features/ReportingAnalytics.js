export default function ReportingAnalytics() {
  return (
    <section className="py-16 bg-white relative z-10">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Reporting & Analytics</span>
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive insights to drive data-informed business decisions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">📊</span>
                Time-Based Reports
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span><strong>Daily Reports:</strong> End-of-day summaries with sales, payments, and cash flow</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span><strong>Weekly Reports:</strong> Week-over-week trends and performance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span><strong>Monthly Reports:</strong> Comprehensive business health overview</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span><strong>Custom Date Range:</strong> Flexible reporting for any period</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">👤</span>
                User-Wise Reports
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Individual cashier performance and sales volume</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Transaction count and average ticket size per user</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Refund and void transaction tracking by clerk</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Login/logout history and working hours</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">💳</span>
                Payment-Wise Reports
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Cash vs card vs credit breakdown</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Digital wallet transaction summary</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Gift card redemption and balance reports</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Payment method preferences and trends</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">🔄</span>
                Refund & Void Reports
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Complete refund history with reasons</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Void transaction log with authorization details</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pattern detection for unusual activity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Financial impact analysis of returns</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="text-3xl">📤</span>
              Export & Distribution
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-gray-800 mb-2">PDF Export</h4>
                <p className="text-gray-600 text-sm">Professional formatted reports ready for printing or sharing</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2">Excel Export</h4>
                <p className="text-gray-600 text-sm">Editable spreadsheets for custom analysis and calculations</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2">Email Reports</h4>
                <p className="text-gray-600 text-sm">Automated scheduled reports delivered to stakeholders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}








