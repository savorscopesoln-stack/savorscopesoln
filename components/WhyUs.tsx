import { whyUs, company } from "@/content/site";
import Button from "./Button";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="label mb-3 text-text-muted">Why {company.name}</p>
            <h2 className="h-display text-3xl sm:text-5xl">
              One partner for the whole project.
            </h2>
            <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-text-muted sm:text-base">
              Excellent. Connected. Your speedboat for creative and digital
              work — quick to move, easy to reach, precise on delivery.
            </p>
            <div className="mt-8">
              <Button href="/quote" variant="link">
                Work with us
              </Button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border-onLight border-t border-border">
              {whyUs.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06} y={16} as="li">
                  <div className="flex flex-col gap-1.5 py-6 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="font-mono text-xs text-text-muted sm:w-10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-body text-sm leading-relaxed text-text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
