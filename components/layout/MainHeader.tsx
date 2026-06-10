"use client";

import Link from "next/link";

export default function MainHeader() {
  return (
    <header className="bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-between py-5">

          <Link href="/" className="flex items-center gap-4">

            <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
              ACS
            </div>

            <div>

              <h1 className="text-3xl font-bold text-slate-900">
                ACS Consultancy
              </h1>

              <p className="text-sm text-gray-500">
                NGO • CSR • Compliance • Legal Services
              </p>

            </div>

          </Link>

          <div className="flex gap-3">

            <Link
              href="/login"
              className="border border-blue-700 text-blue-700 px-5 py-2 rounded-lg font-medium"
            >
              Login
            </Link>

            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white px-5 py-2 rounded-lg font-medium"
            >
              Free Consultation
            </Link>

          </div>

        </div>

      </div>

    </header>
  );
}