import SlideSection from "@/components/home/SlideSection";
import ServicesSection from "@/components/home/ServicesSection";
import CounterSection from "@/components/home/CounterSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <SlideSection />
      <ServicesSection />
      <CounterSection />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}