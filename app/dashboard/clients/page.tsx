async function getClients() {
  const res = await fetch(
    "http://localhost:3000/api/clients",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function ClientsPage() {
  const result = await getClients();

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Clients Management
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Mobile</th>
              <th className="p-4">Service</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>

            {result.data?.map((client: any) => (
              <tr
                key={client.id}
                className="border-t"
              >
                <td className="p-4">
                  {client.name}
                </td>

                <td className="p-4">
                  {client.mobile}
                </td>

                <td className="p-4">
                  {client.service}
                </td>

                <td className="p-4">
                  {client.status}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}