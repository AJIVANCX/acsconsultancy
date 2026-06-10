"use client";

export default function WhyChooseUs() {
  const features = [
    "Expert NGO Consultants",
    "Fast Registration Process",
    "Affordable Pricing",
    "PAN India Services",
    "Legal & Tax Compliance",
    "Dedicated Support Team",
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-blue-700 font-semibold">
            WHY CHOOSE US
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Trusted NGO Consultancy Partner
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item) => (
            <div
              key={item}
              className="bg-slate-50 rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="text-4xl mb-4">
                ✅
              </div>

              <h3 className="text-2xl font-bold">
                {item}
              </h3>

              <p className="mt-3 text-gray-600">
                Professional consultancy services with
                complete registration and compliance support.
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}