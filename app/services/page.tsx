import PageBanner from "@/components/common/PageBanner";

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Complete NGO Registration & Compliance Solutions"
      />

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Trust Registration",
            "Society Registration",
            "Section 8 Company",
            "12A Registration",
            "80G Registration",
            "CSR-1 Registration",
          ].map((item) => (
            <div
              key={item}
              className="bg-white p-8 rounded-3xl shadow-lg"
            >
              <h3 className="text-2xl font-bold">
                {item}
              </h3>
            </div>
          ))}

        </div>

      </section>
    </>
  );
}