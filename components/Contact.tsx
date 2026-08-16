"use client";

import { useState, MouseEvent } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import Button from "./Button";
import Reveal from "./Reveal";
import { company, services } from "@/content/site";

export default function Contact({ defaultService }: { defaultService?: string } = {}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const defaultServiceName =
    services.find((s) => s.pillar === defaultService || s.key === defaultService)?.name ?? services[0].name;

  function readForm(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company_ = String(data.get("company") || "").trim();
    const service = String(data.get("service") || "");
    const budget = String(data.get("budget") || "").trim();
    const timeline = String(data.get("timeline") || "").trim();
    const location = String(data.get("location") || "").trim();
    const details = String(data.get("details") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "Enter your full name.";
    if (!phone) nextErrors.phone = "Enter a phone number so we can reach you.";
    if (!details) nextErrors.details = "Tell us a bit about the project.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return null;
    return { name, phone, email, company: company_, service, budget, timeline, location, details };
  }

  function buildMessage(data: NonNullable<ReturnType<typeof readForm>>) {
    return [
      `Project inquiry — ${company.name}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      data.company ? `Company/Organization: ${data.company}` : null,
      `Service: ${data.service}`,
      data.budget ? `Budget range: ${data.budget}` : null,
      data.timeline ? `Preferred timeline: ${data.timeline}` : null,
      data.location ? `Location: ${data.location}` : null,
      `Details: ${data.details}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleWhatsApp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = readForm(e.currentTarget);
    if (!data) return;
    const text = encodeURIComponent(buildMessage(data));
    window.open(`${company.contact.whatsappHref}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  function handleEmail(e: MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const data = readForm(form);
    if (!data) return;
    const subject = encodeURIComponent(`Project inquiry from ${data.name}`);
    const body = encodeURIComponent(buildMessage(data));
    window.location.href = `mailto:${company.contact.email}?subject=${subject}&body=${body}`;
  }

  const inputClasses =
    "w-full rounded-md border border-border bg-bg px-3.5 py-2.5 font-body text-sm text-text-primary placeholder:text-text-muted";

  return (
    <section id="contact" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
              {company.name}
            </h3>
            <dl className="mt-6 space-y-5 font-body text-sm">
              <div className="flex gap-3.5">
                <MapPin className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-text-primary" strokeWidth={1.75} aria-hidden="true" />
                <dd className="text-text-muted">
                  {company.location.town}, {company.location.country}
                </dd>
              </div>
              <div className="flex gap-3.5">
                <Phone className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-text-primary" strokeWidth={1.75} aria-hidden="true" />
                <a href={company.contact.phoneHref} className="text-text-muted hover:text-text-primary">
                  {company.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3.5">
                <Mail className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-text-primary" strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${company.contact.email}`} className="text-text-muted hover:text-text-primary">
                  {company.contact.email}
                </a>
              </div>
            </dl>
            <div className="mt-7">
              <Button href={company.contact.whatsappHref} variant="whatsapp" external>
                Chat on WhatsApp
              </Button>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="rounded-md border border-border bg-surface-card p-6 shadow-card sm:p-8 lg:col-span-3">
            <h3 className="font-display text-lg font-bold tracking-tight text-text-primary">
              Request a Quote
            </h3>
            <p className="mt-1.5 font-body text-xs text-text-muted">
              Sends straight to WhatsApp — no account needed.
            </p>

            <form className="mt-6 space-y-5" onSubmit={handleWhatsApp} noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Full name
                  </label>
                  <input id="name" name="name" type="text" className={inputClasses} aria-invalid={Boolean(errors.name)} />
                  {errors.name && <p className="mt-1 font-body text-xs text-error">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" className={inputClasses} aria-invalid={Boolean(errors.phone)} />
                  {errors.phone && <p className="mt-1 font-body text-xs text-error">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Email (optional)
                  </label>
                  <input id="email" name="email" type="email" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Company / Organization (optional)
                  </label>
                  <input id="company" name="company" type="text" className={inputClasses} />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                  Service required
                </label>
                <select id="service" name="service" defaultValue={defaultServiceName} className={inputClasses}>
                  {services.map((s) => (
                    <option key={s.key} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="budget" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Budget range (optional)
                  </label>
                  <input id="budget" name="budget" type="text" placeholder="e.g. KSh 20,000 – 50,000" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="timeline" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                    Preferred timeline (optional)
                  </label>
                  <input id="timeline" name="timeline" type="text" placeholder="e.g. Within 2 weeks" className={inputClasses} />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                  Location (optional)
                </label>
                <input id="location" name="location" type="text" className={inputClasses} />
              </div>

              <div>
                <label htmlFor="details" className="mb-1.5 block font-body text-sm font-medium text-text-primary">
                  Project description
                </label>
                <textarea id="details" name="details" rows={4} className={inputClasses} aria-invalid={Boolean(errors.details)} />
                {errors.details && <p className="mt-1 font-body text-xs text-error">{errors.details}</p>}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill bg-[#25D366] px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:brightness-95"
                >
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-pill border border-border px-6 py-3.5 font-body text-sm font-semibold text-text-primary transition-colors hover:border-accent"
                >
                  <Mail size={16} strokeWidth={2} aria-hidden="true" />
                  Email Instead
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
