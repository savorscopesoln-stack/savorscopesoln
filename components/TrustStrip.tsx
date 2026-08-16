import Reveal from "./Reveal";

// Qualitative, not fabricated numbers — no invented stats per brief §12.
const items = ["Creative Production", "Digital Solutions", "Security Systems", "Kenya & Beyond"];

export default function TrustStrip() {
  return (
    <div className="border-y border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-6 md:px-8">
        <Reveal className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:justify-between">
          {items.map((item) => (
            <span key={item} className="label text-text-muted">{item}</span>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
