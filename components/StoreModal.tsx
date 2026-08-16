"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { StoreItem } from "@/content/site";
import { pillarImage } from "@/lib/stockImages";
import Button from "./Button";

export default function StoreModal({ item, onClose }: { item: StoreItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-border bg-surface-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg/70 text-text-primary backdrop-blur hover:text-accent"
            >
              <X size={18} />
            </button>

            <div className="relative h-48 w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pillarImage(item.pillar, 1)} alt="" className="h-full w-full object-cover" />
            </div>

            <div className="p-7">
              <span className="label text-accent">{item.pillar}</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-text-primary">{item.name}</h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-text-muted">{item.description}</p>

              <p className="label mt-6 mb-2 text-text-muted">What&rsquo;s included</p>
              <ul className="flex flex-wrap gap-1.5">
                {item.includes.map((inc) => (
                  <li key={inc} className="rounded-pill border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-text-muted">{inc}</li>
                ))}
              </ul>

              <p className="mt-6 font-body text-xs text-text-muted">
                Pricing depends on scope — request a quote and we&rsquo;ll get back to you with a clear estimate.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/quote?service=${item.pillar}&item=${item.slug}`} variant="primary">Request Quote →</Button>
                <button type="button" onClick={onClose} className="font-body text-sm text-text-muted hover:text-text-primary">
                  Keep browsing
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
