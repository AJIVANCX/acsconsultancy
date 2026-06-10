"use client";

import Link from "next/link";

export default function SlideSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-900 to-indigo-950 text-white">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-28">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <span className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-bold">
              India's Trusted NGO Consultancy
            </span>

            <h1 className="text-6xl font-extrabold leading-tight mt-6">

              NGO Registration
              <br />

              <span className="text-cyan-400">
                & Compliance Services
              </span>

            </h1>

            <p className="mt-6 text-xl text-slate-300 max-w-2xl">
              Trust Registration, Society Registration,
              Section 8 Company, 12A, 80G, CSR-1,
              NGO Darpan & Compliance Services.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                href="/contact"
                className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
              >
                Free Consultation
              </Link>

              <Link
                href="/services"
                className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
              >
                Explore Services
              </Link>

            </div>

          </div>

          {/* Right Side */}
          <div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">

              <h2 className="text-3xl font-bold mb-6">
                Popular Services
              </h2>

              <div className="grid gap-4">

                {[
                  "Trust Registration",
                  "Society Registration",
                  "Section 8 Company",
                  "12A Registration",
                  "80G Registration",
                  "CSR-1 Registration",
                  "NGO Darpan",
                  "FCRA Registration"
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-white/10 p-4 rounded-xl hover:bg-white/20 transition"
                  >
                    ✅ {item}
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}