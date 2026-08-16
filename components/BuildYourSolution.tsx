"use client";

import Link from "next/link";
import { ArrowRight, Camera, Video, Palette, ShieldCheck, LayoutGrid, HelpCircle } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const options = [
  { label: "I need a website", icon: LayoutGrid, href: "/quote?service=digital" },
  { label: "I need photography", icon: Camera, href: "/quote?service=creative" },
  { label: "I need video", icon: Video, href: "/quote?service=creative" },
  { label: "I need branding", icon: Palette, href: "/quote?service=creative" },
  { label: "I need CCTV", icon: ShieldCheck, href: "/quote?service=security" },
  { label: "I'm not sure", icon: HelpCircle, href: "/quote" },
];

export default function BuildYourSolution() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Not Sure Where to Start?" title="WHAT DO YOU NEED?" align="center" />
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          {options.map((opt, i) => (
            <Reveal key={opt.label} delay={i * 0.05}>
              <Link
                href={opt.href}
                className="group flex h-full flex-col items-center justify-center gap-3 rounded-md border border-border bg-surface-card px-4 py-8 text-center transition-colors hover:border-accent"
              >
                <opt.icon size={22} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                <span className="font-body text-sm font-medium text-text-primary">{opt.label}</span>
                <ArrowRight size={14} className="text-text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
