"use client";

const services = [
  "Trust Registration",
  "Society Registration",
  "Section 8 Company",
  "12A Registration",
  "80G Registration",
  "CSR-1 Registration",
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600">
            Complete NGO Registration & Compliance Solutions
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service}
              className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold">
                {service}
              </h3>

              <p className="mt-4 text-gray-600">
                Professional consultancy service for {service}.
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}