import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export function RealProjectCard({
  href, image, category, title, description, delay = 0, tall = false,
}: {
  href: string; image: string; category: string; title: string; description: string; delay?: number; tall?: boolean;
}) {
  return (
    <Reveal delay={delay} className={tall ? "sm:row-span-2" : ""}>
      <Link href={href} className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface-card">
        <div className={`relative w-full overflow-hidden ${tall ? "h-72 sm:h-full sm:min-h-[420px]" : "h-56"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="label text-accent">{category}</span>
          <h3 className="mt-2 font-display text-lg font-bold text-text-primary">{title}</h3>
          <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-text-muted">{description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-text-primary group-hover:text-accent">
            View Project <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function PlaceholderProjectCard({ label, delay = 0 }: { label: string; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface p-8 text-center">
        <span className="label text-text-muted">{label}</span>
        <p className="mt-3 max-w-[220px] font-body text-xs text-text-muted">
          Real project photography will go here once confirmed.
        </p>
      </div>
    </Reveal>
  );
}
