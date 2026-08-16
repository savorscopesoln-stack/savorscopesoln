"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// Cinematic scroll-reveal — fades and lifts content into place once, the
// restrained way premium/editorial sites (Kümmerlein, luxury-interiors
// portfolios) stage content rather than showing it all flat and static.
const tags = {
  div: motion.div,
  li: motion.li,
  span: motion.span,
} as const;

export default function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
  once = true,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: keyof typeof tags;
}) {
  const MotionTag = tags[as];
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
