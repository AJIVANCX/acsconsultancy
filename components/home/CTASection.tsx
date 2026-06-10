"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-900 text-white">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Start Your NGO Registration Today
        </h2>

        <p className="mt-6 text-xl text-blue-100">
          Get expert support for Trust Registration,
          Society Registration, Section 8 Company,
          12A, 80G & CSR-1 Registration.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <Link
            href="/contact"
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold"
          >
            Free Consultation
          </Link>

          <Link
            href="/apply-now"
            className="border border-white px-8 py-4 rounded-xl"
          >
            Apply Now
          </Link>

        </div>

      </div>

    </section>
  );
}