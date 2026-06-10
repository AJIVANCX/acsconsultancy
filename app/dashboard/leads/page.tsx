async function getLeads() {
  const res = await fetch("http://localhost:3000/api/leads", {
    cache: "no-store",
  });

  return res.json();
}

export default async function LeadsPage() {
  const result = await getLeads();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Lead Management</h1>

        <div className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Total Leads: {result.count}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Mobile</th>
              <th className="p-4 text-left">Service</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {result.data?.map((lead: any) => (
              <tr key={lead.id} className="border-t">
                <td className="p-4">{lead.id}</td>
                <td className="p-4">{lead.name}</td>
                <td className="p-4">{lead.mobile}</td>
                <td className="p-4">{lead.service}</td>
                <td className="p-4">
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                    {lead.status}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded">
                    Edit
                  </button>

                  <button className="bg-red-600 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}