"use client";

export default function TopBar() {
  return (
    <div className="bg-slate-950 text-white text-sm">

      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">

        <div className="flex flex-wrap gap-4">

          <span>📞 +91 7000000000</span>

          <span>✉ info@acsconsultancy.in</span>

        </div>

        <div className="hidden md:flex gap-5">

          <span>12A Registration</span>

          <span>80G Registration</span>

          <span>CSR-1 Registration</span>

        </div>

      </div>

    </div>
  );
}