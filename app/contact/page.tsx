import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SavorScope Soln — phone, email, WhatsApp or the project enquiry form.",
};

export default function ContactPage() {
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-10 md:px-8">
          <SectionHeading eyebrow="Contact" title="Let's start a conversation." body="Reach out directly, or use the quote form below to tell us about your project." />
        </div>
      </section>
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
