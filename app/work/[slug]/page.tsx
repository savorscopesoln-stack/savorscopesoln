import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} — ${project.category}`, description: project.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((proj) => proj.slug === slug);
  if (!p) notFound();

  const others = projects.filter((proj) => proj.slug !== p.slug);

  return (
    <main>
      <Header />

      <section className="border-b border-border bg-bg pt-28">
        <div className="mx-auto max-w-content px-5 pb-12 md:px-8">
          <span className="label text-accent">{p.category}</span>
          <h1 className="h-display mt-3 max-w-3xl text-4xl text-text-primary sm:text-6xl">{p.title}</h1>
          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-text-muted">{p.description}</p>
          <div className="mt-6">
            <Button href={p.url} variant="link" external>Visit live site</Button>
          </div>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-content px-5 py-10 md:px-8">
          <Reveal className="overflow-hidden rounded-lg border border-border bg-surface-card">
            <Image src={p.image} alt={`${p.title} website screenshot`} width={1600} height={1000} className="h-auto w-full" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-5 py-16 md:px-8 lg:grid-cols-3">
          <Reveal>
            <p className="label mb-3 text-accent">The Challenge</p>
            <p className="font-body text-sm leading-relaxed text-text-muted">{p.challenge}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="label mb-3 text-accent">The Approach</p>
            <p className="font-body text-sm leading-relaxed text-text-muted">{p.approach}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="label mb-3 text-accent">The Solution</p>
            <p className="font-body text-sm leading-relaxed text-text-muted">{p.solutionSummary}</p>
          </Reveal>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-border bg-bg">
          <div className="mx-auto max-w-content px-5 py-16 md:px-8">
            <p className="label mb-6 text-accent">Next Project</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {others.map((op) => (
                <a key={op.slug} href={`/work/${op.slug}`} className="group flex items-center justify-between rounded-lg border border-border bg-surface-card p-6 hover:border-accent">
                  <div>
                    <span className="label text-text-muted">{op.category}</span>
                    <p className="mt-1 font-display text-lg font-bold text-text-primary">{op.title}</p>
                  </div>
                  <span className="font-body text-sm text-text-muted group-hover:text-accent">View →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-bg">
        <div className="mx-auto max-w-content px-5 py-16 text-center md:px-8">
          <p className="font-body text-sm text-text-muted">More case studies will be added here as further projects are confirmed.</p>
          <div className="mt-6">
            <Button href="/work" variant="secondary">← Back to all work</Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton message={`Hi SavorScope, I saw the ${p.title} project — I'd like to discuss a similar project.`} />
    </main>
  );
}
