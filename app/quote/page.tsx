import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Tell SavorScope Soln about your project and get a quote via WhatsApp or email.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; item?: string }>;
}) {
  const { service } = await searchParams;
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-6 md:px-8">
          <SectionHeading
            eyebrow="Request a Quote"
            title="Tell us what you're building."
            body="A few details now saves back-and-forth later. This sends straight to WhatsApp or email — no account, no waiting on a form submission that might silently fail."
          />
        </div>
      </section>
      <Contact defaultService={service} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
