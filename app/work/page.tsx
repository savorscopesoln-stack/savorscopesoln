import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { RealProjectCard, PlaceholderProjectCard } from "@/components/ProjectCard";
import { projects, portfolioPlaceholders } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "A selection of SavorScope Soln's creative, digital and security projects.",
};

export default function WorkPage() {
  return (
    <main>
      <Header />
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-16 md:px-8">
          <SectionHeading eyebrow="Portfolio" title="SELECTED WORK" body="A selection of projects across creative production, digital development and technology. Click through any project for the full case study." />
        </div>
      </section>
      <section className="bg-bg">
        <div className="mx-auto max-w-content px-5 py-16 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <RealProjectCard
                key={project.slug}
                href={`/work/${project.slug}`}
                image={project.image}
                category={project.category}
                title={project.title}
                description={project.description}
                delay={i * 0.06}
                tall={i === 0}
              />
            ))}
            {portfolioPlaceholders.map((p, i) => (
              <PlaceholderProjectCard key={p.pillar} label={p.label} delay={(projects.length + i) * 0.06} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
