"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "./Button";
import { company } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;
const lines = ["WE CREATE.", "CAPTURE.", "CONNECT.", "SECURE."];

export default function Hero() {
  return (
    <section className="relative -mt-16 flex min-h-screen items-center overflow-hidden bg-bg noise">
      <Image
        src="/hero-portrait.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 object-cover object-top opacity-60"
        aria-hidden="true"
      />
      <ApertureField />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(8,10,13,0.35) 0%, rgba(8,10,13,0.75) 65%, rgba(8,10,13,0.97) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-content px-5 pt-16 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="label mb-6 text-accent"
        >
          {company.name} · {company.location.town}, {company.location.country}
        </motion.p>

        <h1 className="max-w-5xl">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease }}
                className="h-display block text-[2.6rem] text-text-primary sm:text-6xl lg:text-hero"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease }}
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12"
        >
          <p className="font-body text-base leading-relaxed text-text-muted sm:text-lg md:col-span-6 lg:col-span-5">
            Creative media, digital experiences and security solutions for businesses, institutions
            and organizations — one partner, from concept to finished product.
          </p>
          <div className="flex flex-col gap-4 md:col-span-6 md:items-end lg:col-span-7">
            <div className="flex flex-wrap gap-4 md:justify-end">
              <Button href="/quote" variant="primary">Start a Project →</Button>
              <Button href="/work" variant="secondary">Explore Our Work</Button>
            </div>
            <p className="label text-text-muted md:text-right">Photography · Video · Design · Web · Security</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="label text-text-muted">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-accent"
          aria-hidden="true"
        />
      </motion.div>
    </section>
  );
}

// Abstract aperture-blade motif — the same camera/viewfinder language as the
// old hero, retuned for the lime accent. Avoids fabricating photography we
// don't have while still nodding at Creative + Digital + Security.
function ApertureField() {
  const blades = Array.from({ length: 8 });
  return (
    <motion.svg
      viewBox="0 0 800 800"
      className="absolute left-1/2 top-1/2 h-[140vh] w-[140vh] -translate-x-1/2 -translate-y-1/2 sm:h-[110vh] sm:w-[110vh]"
      animate={{ rotate: 360 }}
      transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
      aria-hidden="true"
    >
      <g transform="translate(400 400)">
        {blades.map((_, i) => (
          <polygon
            key={i}
            points="0,0 230,-30 260,70"
            fill="none"
            stroke="#B7F34A"
            strokeOpacity={0.07 + (i % 3) * 0.03}
            strokeWidth={1.2}
            transform={`rotate(${i * 45})`}
          />
        ))}
        <circle r="280" fill="none" stroke="rgba(245,247,250,0.08)" strokeWidth={1} />
        <circle r="180" fill="none" stroke="rgba(245,247,250,0.08)" strokeWidth={1} />
      </g>
    </motion.svg>
  );
}
