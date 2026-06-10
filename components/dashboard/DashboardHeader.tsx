export default function DashboardHeader() {
  return (
    <div className="bg-white shadow p-5 rounded-xl flex justify-between items-center">

      <h1 className="text-3xl font-bold">
        ACS CRM Dashboard
      </h1>

      <button
        className="bg-red-600 text-white px-5 py-2 rounded-lg"
      >
        Logout
      </button>

    </div>
  );
}