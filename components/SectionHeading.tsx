import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="label mb-3 text-accent">{eyebrow}</p>}
      <h2 className="h-display text-3xl text-text-primary sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 font-body text-base leading-relaxed text-text-muted sm:text-lg">{body}</p>}
    </Reveal>
  );
}
