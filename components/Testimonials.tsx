import { testimonials } from "@/content/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Built per brief §30/§57 — genuine testimonials only. None have been
// supplied yet, so this renders an honest empty state rather than fabricated
// quotes. Once real testimonials are confirmed, add them to content/site.ts
// and this section will render them automatically.
export default function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-24">
          <SectionHeading eyebrow="Client Voices" title="What clients say" align="center" />
          <Reveal className="mx-auto mt-10 max-w-md text-center">
            <p className="font-body text-sm text-text-muted">
              We&rsquo;re gathering testimonials from recent projects — check back soon.
            </p>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Client Voices" title="What clients say" align="center" />
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="rounded-lg border border-border bg-surface-card p-7">
              <p className="font-body text-sm leading-relaxed text-text-primary">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 font-display text-sm font-bold text-text-primary">{t.name}</p>
              <p className="font-body text-xs text-text-muted">{t.organization} · {t.service}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
