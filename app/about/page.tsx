import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import FinalCTA from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "About",
  description: "SavorScope Soln is a creative technology company based in Kisii, Kenya — one studio, multiple capabilities.",
};

export default function AboutPage() {
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-16 md:px-8">
          <SectionHeading eyebrow="About SavorScope" title={<>ONE STUDIO.<br />MULTIPLE CAPABILITIES.</>} />
        </div>
      </section>
      <About />
      <WhyUs />
      <Process />
      <Industries />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
