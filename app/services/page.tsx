import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import Pillars from "@/components/Pillars";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Creative, digital and security services from SavorScope Soln — photography, videography, design, web development, web applications, digital systems and CCTV installation in Kenya.",
};

export default function ServicesPage() {
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-16 md:px-8">
          <SectionHeading eyebrow="What We Do" title="CREATIVE + DIGITAL + SECURITY" body="Everything SavorScope builds sits at the intersection of these three capabilities." />
        </div>
      </section>
      <Pillars />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
