import { projects, portfolioPlaceholders } from "@/content/site";
import { RealProjectCard, PlaceholderProjectCard } from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

export default function SelectedWork() {
  return (
    <section id="work" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Portfolio" title="SELECTED WORK" body="A selection of projects across creative production, digital development and technology." />
          <Button href="/work" variant="link" className="shrink-0">View all work</Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}
