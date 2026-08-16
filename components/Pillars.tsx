import { pillars } from "@/content/site";
import { pillarImage } from "@/lib/stockImages";
import Reveal from "./Reveal";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

export default function Pillars() {
  return (
    <section id="pillars" className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="What We Do"
          title={<>ONE STUDIO.<br />THREE CAPABILITIES.</>}
          body="From visual storytelling to digital infrastructure and physical security, SavorScope brings multiple capabilities together under one roof."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.key} delay={i * 0.08} className="group relative overflow-hidden rounded-lg border border-border bg-surface-card">
              <div className="relative h-56 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pillarImage(pillar.key, 0)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/10 to-transparent" />
              </div>
              <div className="p-7">
                <span className="label text-accent">{pillar.name}</span>
                <p className="mt-2 font-display text-xl font-bold text-text-primary">{pillar.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.services.slice(0, 4).map((s) => (
                    <li key={s.name} className="rounded-pill border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-text-muted">
                      {s.name}
                    </li>
                  ))}
                </ul>
                <Button href={pillar.href} variant="link" className="mt-6">
                  Explore {pillar.name}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
