import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FinalCTA from "@/components/FinalCTA";
import PillarDetail from "@/components/PillarDetail";
import AIDemo from "@/components/AIDemo";
import { pillars } from "@/content/site";

const pillar = pillars.find((p) => p.key === "digital")!;

export const metadata: Metadata = {
  title: pillar.name,
  description: pillar.description,
};

export default function DigitalPage() {
  return (
    <main>
      <Header />
      <PillarDetail pillar={pillar} />
      <AIDemo />
      <FinalCTA />
      <Footer />
      <WhatsAppButton message={`Hi SavorScope, I'd like to enquire about your ${pillar.name} services.`} />
    </main>
  );
}
