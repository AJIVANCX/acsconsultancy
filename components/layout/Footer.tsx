"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          <div>

            <h2 className="text-3xl font-bold text-cyan-400">
              ACS Consultancy
            </h2>

            <p className="mt-4 text-gray-300">
              NGO Registration, Trust Registration,
              Society Registration, Section 8 Company,
              12A, 80G, CSR-1 & Compliance Services.
            </p>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-4">
              Services
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>Trust Registration</li>
              <li>Society Registration</li>
              <li>Section 8 Company</li>
              <li>12A Registration</li>
              <li>80G Registration</li>
            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">

              <li>
                <Link href="/about">About Us</Link>
              </li>

              <li>
                <Link href="/services">Services</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>

            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-4">
              Contact
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>📞 +91 7000000000</li>
              <li>✉ info@acsconsultancy.in</li>
              <li>📍 Darbhanga, Bihar</li>
            </ul>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 py-5 text-center text-gray-400">
        © 2026 ACS Consultancy. All Rights Reserved.
      </div>

    </footer>
  );
}