import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import StoreCatalogue from "@/components/StoreCatalogue";
import { storeItems, pillars } from "@/content/site";

export const metadata: Metadata = {
  title: "Store",
  description: "Tools, technology and creative solutions from SavorScope Soln — browse creative, digital and security packages.",
};

export default function StorePage() {
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-16 md:px-8">
          <SectionHeading eyebrow="Savor Scope Store" title="Tools, technology and creative solutions." body="Click any item to see what's included. Pricing depends on scope, so nothing here is a fixed shelf price — every item routes to a quick quote request." />
        </div>
      </section>

      <StoreCatalogue items={storeItems} pillars={pillars} groupByPillar />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
