"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import Reveal from "./Reveal";
import { company } from "@/content/site";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-bg py-24 md:py-32">
      <motion.svg
        viewBox="0 0 800 800"
        className="absolute left-1/2 top-1/2 h-[90vw] w-[90vw] -translate-x-1/2 -translate-y-1/2 opacity-50 sm:h-[46rem] sm:w-[46rem]"
        animate={{ rotate: -360 }}
        transition={{ duration: 220, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <g transform="translate(400 400)">
          {Array.from({ length: 8 }).map((_, i) => (
            <polygon key={i} points="0,0 230,-30 260,70" fill="none" stroke="#B7F34A" strokeOpacity={0.08 + (i % 3) * 0.03} strokeWidth={1.2} transform={`rotate(${i * 45})`} />
          ))}
        </g>
      </motion.svg>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(8,10,13,0) 0%, rgba(8,10,13,0.9) 78%)" }}
        aria-hidden="true"
      />

      <Reveal className="relative mx-auto max-w-content px-5 md:px-8">
        <p className="label mb-3 text-accent">Have an idea?</p>
        <h2 className="h-display max-w-2xl text-3xl text-text-primary sm:text-5xl">
          LET&rsquo;S BUILD IT.
        </h2>
        <p className="mt-5 max-w-md font-body text-base text-text-muted">
          Whether you need a visual campaign, a digital platform, a website or a security
          system — tell {company.name} what you&rsquo;re building.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/quote" variant="primary">Start a Project →</Button>
          <Button href={company.contact.whatsappHref} variant="whatsapp" external>WhatsApp Us</Button>
        </div>
      </Reveal>
    </section>
  );
}
