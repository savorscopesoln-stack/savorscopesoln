import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Pillars from "@/components/Pillars";
import SelectedWork from "@/components/SelectedWork";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import BuildYourSolution from "@/components/BuildYourSolution";
import StorePreview from "@/components/StorePreview";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustStrip />
      <Pillars />
      <SelectedWork />
      <About />
      <WhyUs />
      <Process />
      <BuildYourSolution />
      <StorePreview />
      <Industries />
      <Testimonials />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
