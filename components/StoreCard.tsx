"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { StoreItem } from "@/content/site";
import { pillarImage } from "@/lib/stockImages";
import Reveal from "./Reveal";

export default function StoreCard({
  item, delay = 0, imgIndex = 0, onOpen,
}: { item: StoreItem; delay?: number; imgIndex?: number; onOpen: (item: StoreItem) => void }) {
  return (
    <Reveal delay={delay}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-surface-card text-left transition-colors hover:border-accent"
      >
        <div className="relative h-40 w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pillarImage(item.pillar, imgIndex)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bg/70 text-text-primary backdrop-blur transition-colors group-hover:bg-accent group-hover:text-accent-ink">
            <Plus size={16} aria-hidden="true" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="label text-accent">{item.pillar}</span>
          <h3 className="mt-2 font-display text-lg font-bold text-text-primary">{item.name}</h3>
          <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-text-muted">{item.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-text-primary group-hover:text-accent">
            View Details <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </button>
    </Reveal>
  );
}
