import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import StreamingText from "./ui/streaming-text";

// Presents the streaming-text demo as a framed "product UI" mockup —
// the interactive answer streams and re-loops on its own, no props needed.
export default function AIDemo() {
  return (
    <section className="border-b border-border bg-bg-alt">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="An example of what we build"
          title="AI-powered interfaces, not just websites"
          body="A live example of a streaming AI-answer component — the kind of interactive feature we can build into a dashboard, internal tool or client-facing product."
        />

        <Reveal delay={0.1} className="mt-10 flex justify-center md:mt-14">
          <div className="w-full max-w-md overflow-hidden rounded-lg border border-border bg-surface-card shadow-lift">
            {/* window chrome */}
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="label ml-2 text-text-muted">live preview</span>
            </div>
            <div className="bg-[var(--page,_#fafafb)] p-6">
              <StreamingText />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
