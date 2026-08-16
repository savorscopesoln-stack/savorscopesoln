import { process } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="How We Work" title="From idea to delivery." />
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.06} className="bg-bg p-6">
              <span className="font-mono text-xs text-accent">{step.step}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-text-primary">{step.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-text-muted">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
