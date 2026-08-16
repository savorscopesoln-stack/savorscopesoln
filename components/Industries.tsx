import { industries } from "@/content/site";
import Reveal from "./Reveal";

export default function Industries() {
  return (
    <section className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8 md:py-20">
        <Reveal>
          <p className="label mb-6 text-text-muted">Who We Work With</p>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((item) => (
              <span
                key={item}
                className="rounded-pill border border-border px-4 py-2 font-body text-sm text-text-primary transition-colors hover:border-accent"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
