import PageBanner from "@/components/common/PageBanner";
import Link from "next/link";

export default function TrustRegistrationPage() {
  return (
    <>
      <PageBanner
        title="Trust Registration"
        subtitle="Public Charitable Trust Registration Services Across India"
      />

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-12">

          <div>

            <h2 className="text-4xl font-bold mb-6">
              Trust Registration Services
            </h2>

            <p className="text-lg text-gray-600 leading-8">
              We provide complete Trust Registration
              services including Drafting of Trust Deed,
              PAN Application, Bank Account Support,
              12A Registration and 80G Registration.
            </p>

            <ul className="mt-8 space-y-4">
              <li>✅ Trust Deed Drafting</li>
              <li>✅ Registration Support</li>
              <li>✅ PAN Application</li>
              <li>✅ Bank Account Assistance</li>
              <li>✅ 12A Registration</li>
              <li>✅ 80G Registration</li>
            </ul>

          </div>

          <div className="bg-slate-50 p-8 rounded-3xl shadow-lg">

            <h3 className="text-3xl font-bold mb-6">
              Apply Now
            </h3>

            <form className="grid gap-4">

              <input
                type="text"
                placeholder="Full Name"
                className="border p-4 rounded-xl"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="border p-4 rounded-xl"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border p-4 rounded-xl"
              />

              <button className="bg-blue-700 text-white py-4 rounded-xl">
                Submit Inquiry
              </button>

            </form>

          </div>

        </div>

      </section>
    </>
  );
}