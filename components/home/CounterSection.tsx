"use client";

export default function CounterSection() {
  const stats = [
    { number: "1000+", label: "Happy Clients" },
    { number: "500+", label: "NGO Registrations" },
    { number: "100+", label: "CSR Projects" },
    { number: "15+", label: "Years Experience" },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-950 text-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center bg-white/10 backdrop-blur-lg rounded-3xl p-8"
            >
              <h2 className="text-5xl font-bold text-cyan-400">
                {item.number}
              </h2>

              <p className="mt-3 text-lg">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}