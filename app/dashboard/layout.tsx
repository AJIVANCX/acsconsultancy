export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-blue-900 text-white p-4">
        ACS Consultancy CRM
      </div>

      {children}
    </div>
  );
}