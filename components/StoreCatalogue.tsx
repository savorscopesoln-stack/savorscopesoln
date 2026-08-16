"use client";

import { useState } from "react";
import { StoreItem, Pillar } from "@/content/site";
import StoreCard from "./StoreCard";
import StoreModal from "./StoreModal";

export default function StoreCatalogue({
  items, pillars, groupByPillar = false,
}: { items: StoreItem[]; pillars?: Pillar[]; groupByPillar?: boolean }) {
  const [active, setActive] = useState<StoreItem | null>(null);

  if (groupByPillar && pillars) {
    return (
      <>
        {pillars.map((pillar) => {
          const pillarItems = items.filter((i) => i.pillar === pillar.key);
          if (pillarItems.length === 0) return null;
          return (
            <section key={pillar.key} className="border-b border-border bg-bg">
              <div className="mx-auto max-w-content px-5 py-14 md:px-8">
                <p className="label mb-6 text-accent">{pillar.name}</p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {pillarItems.map((item, i) => (
                    <StoreCard key={item.slug} item={item} delay={i * 0.05} imgIndex={i} onOpen={setActive} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
        <StoreModal item={active} onClose={() => setActive(null)} />
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {items.map((item, i) => (
          <StoreCard key={item.slug} item={item} delay={i * 0.08} imgIndex={i} onOpen={setActive} />
        ))}
      </div>
      <StoreModal item={active} onClose={() => setActive(null)} />
    </>
  );
}
