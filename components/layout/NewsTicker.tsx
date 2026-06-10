"use client";

const news = [
  "Trust Registration Available Across India",
  "12A Registration Support for NGOs",
  "80G Registration for Tax Benefits",
  "CSR-1 Registration & CSR Consultancy",
  "NGO Darpan Registration Services",
  "Section 8 Company Incorporation",
];

export default function NewsTicker() {
  return (
    <div className="bg-red-600 text-white overflow-hidden">

      <div className="flex">

        <div className="bg-black px-6 py-3 font-bold whitespace-nowrap">
          Latest Updates
        </div>

        <div className="overflow-hidden flex-1">

          <div className="animate-marquee whitespace-nowrap py-3">

            {news.map((item, index) => (
              <span
                key={index}
                className="mx-8"
              >
                🔥 {item}
              </span>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}