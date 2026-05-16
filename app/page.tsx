import { Hero } from "@/components/sections/Hero";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { MaintenancePlans } from "@/components/sections/MaintenancePlans";
import { Testimonials } from "@/components/sections/Testimonials";
import { Financing } from "@/components/sections/Financing";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <Services />
      <WhyChooseUs />
      <MaintenancePlans />
      <ServiceArea />
      <Testimonials />
      <Financing />
      <FAQ />
      <ContactForm />
    </>
  );
}
