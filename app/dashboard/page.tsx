export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100">

      <div className="grid lg:grid-cols-[280px_1fr]">

        {/* Sidebar */}
        <aside className="bg-slate-950 text-white min-h-screen p-6">

          <h2 className="text-3xl font-bold mb-10">
            ACS CRM
          </h2>

          <ul className="space-y-4">

            <li>📊 Dashboard</li>
            <li>👥 Leads</li>
            <li>📁 Clients</li>
            <li>🏢 Trust Cases</li>
            <li>🏛 Society Cases</li>
            <li>📄 Section 8 Cases</li>
            <li>💰 12A Cases</li>
            <li>🎯 80G Cases</li>
            <li>🤝 CSR-1 Cases</li>
            <li>⚙ Settings</li>

          </ul>

        </aside>

        {/* Main Content */}
        <main className="p-8">

          <h1 className="text-4xl font-bold mb-10">
            Dashboard Overview
          </h1>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-blue-700">
                125
              </h2>
              <p>Total Leads</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-green-600">
                65
              </h2>
              <p>Active Clients</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-orange-600">
                18
              </h2>
              <p>Pending Cases</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h2 className="text-4xl font-bold text-purple-600">
                ₹5.2L
              </h2>
              <p>Revenue</p>
            </div>

          </div>

          {/* Recent Leads */}
          <div className="bg-white mt-10 rounded-3xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-6">
              Recent Leads
            </h2>

            <table className="w-full">

              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Name</th>
                  <th className="text-left py-3">Service</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-b">
                  <td className="py-3">Raj Kumar</td>
                  <td>Trust Registration</td>
                  <td>Pending</td>
                </tr>

                <tr className="border-b">
                  <td className="py-3">Anita Sharma</td>
                  <td>80G Registration</td>
                  <td>Completed</td>
                </tr>

              </tbody>

            </table>

          </div>

        </main>

      </div>

    </div>
  );
}