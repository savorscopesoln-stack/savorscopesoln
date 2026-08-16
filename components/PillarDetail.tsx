import { Pillar } from "@/content/site";
import { pillarImage } from "@/lib/stockImages";
import Reveal from "./Reveal";
import Button from "./Button";

export default function PillarDetail({ pillar }: { pillar: Pillar }) {
  return (
    <>
      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-16 md:px-8">
          <Reveal>
            <span className="label text-accent">{pillar.name}</span>
            <h1 className="h-display mt-3 max-w-2xl text-4xl text-text-primary sm:text-6xl">{pillar.tagline}</h1>
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-text-muted">{pillar.description}</p>
            <div className="mt-8">
              <Button href={`/quote?service=${pillar.key}`} variant="primary">Request a Quote →</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-content px-5 py-16 md:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {pillar.services.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.06} className="overflow-hidden rounded-lg border border-border bg-surface-card">
                <div className="relative h-44 w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pillarImage(pillar.key, i)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-lg font-bold text-text-primary">{s.name}</h2>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text-muted">{s.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.includes.map((inc) => (
                      <li key={inc} className="rounded-pill border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-text-muted">{inc}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
