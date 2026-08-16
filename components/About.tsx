import { company } from "@/content/site";
import { stock } from "@/lib/stockImages";
import ViewfinderFrame from "./ViewfinderFrame";
import Button from "./Button";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-6">
            <p className="label mb-3 text-accent">One Studio. Multiple Capabilities.</p>
            <h2 className="h-display text-3xl text-text-primary sm:text-5xl">
              Simplicity that
              <br />
              actually delivers.
            </h2>
            <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-text-muted sm:text-lg">
              {company.name} is a creative and technology solutions company
              based in {company.location.town}, {company.location.country}. We
              turn complex briefs into clear, professional visual, digital and
              security work — for businesses, institutions and individuals
              who want it done right the first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Button href="/services" variant="link">Discover our services</Button>
              <Button href="/about" variant="link">More about us</Button>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={30} className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-surface-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={stock.design[2]} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
              <ViewfinderFrame className="m-6" color="#B7F34A" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
