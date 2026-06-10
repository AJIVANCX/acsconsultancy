import PageBanner from "@/components/common/PageBanner";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About ACS Consultancy"
        subtitle="Professional NGO Registration & Compliance Consultancy Services"
      />

      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold mb-6">
          Who We Are
        </h2>

        <p className="text-lg text-gray-600 leading-8">
          ACS Consultancy provides NGO Registration,
          Trust Registration, Society Registration,
          Section 8 Company Registration,
          12A Registration, 80G Registration,
          CSR-1 Registration and Compliance Services
          across India.
        </p>

      </section>
    </>
  );
}