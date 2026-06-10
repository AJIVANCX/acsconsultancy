"use client";

const testimonials = [
  {
    name: "Raj Kumar",
    role: "NGO Founder",
    review:
      "ACS Consultancy helped us complete Trust Registration and 12A Registration smoothly.",
  },
  {
    name: "Anita Sharma",
    role: "Social Worker",
    review:
      "Excellent support for NGO Darpan and 80G Registration. Highly recommended.",
  },
  {
    name: "Vikash Singh",
    role: "CSR Coordinator",
    review:
      "Professional team with excellent CSR-1 registration and compliance services.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-blue-700 font-semibold">
            TESTIMONIALS
          </span>

          <h2 className="text-5xl font-bold mt-4">
            What Our Clients Say
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white p-8 rounded-3xl shadow-lg"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600">
                {item.review}
              </p>

              <h3 className="mt-6 font-bold text-xl">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.role}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}