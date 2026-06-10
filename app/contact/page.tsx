import PageBanner from "@/components/common/PageBanner";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Get Free NGO Registration Consultation"
      />

      <section className="max-w-5xl mx-auto px-6 py-20">

        <form className="grid gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="border p-4 rounded-xl"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-4 rounded-xl"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="border p-4 rounded-xl"
          />

          <textarea
            rows={5}
            placeholder="Message"
            className="border p-4 rounded-xl"
          />

          <button className="bg-blue-700 text-white py-4 rounded-xl">
            Submit Inquiry
          </button>

        </form>

      </section>
    </>
  );
}