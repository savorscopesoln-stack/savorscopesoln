import Image from "next/image";
import Link from "next/link";
import { company, pillars } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface text-text-muted">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt={`${company.name} logo`} width={30} height={30} className="h-[30px] w-[30px]" />
              <p className="font-display text-lg font-bold text-text-primary">SAVOR SCOPE</p>
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed">Creative · Digital · Security</p>
          </div>

          <div>
            <p className="label mb-4 text-text-primary">Services</p>
            <ul className="space-y-2 font-body text-sm">
              {pillars.map((p) => (
                <li key={p.key}><Link href={p.href} className="hover:text-accent">{p.name}</Link></li>
              ))}
              <li><Link href="/store" className="hover:text-accent">Store</Link></li>
            </ul>
          </div>

          <div>
            <p className="label mb-4 text-text-primary">Company</p>
            <ul className="space-y-2 font-body text-sm">
              <li><Link href="/work" className="hover:text-accent">Work</Link></li>
              <li><Link href="/about" className="hover:text-accent">About</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
              <li><Link href="/quote" className="hover:text-accent">Request Quote</Link></li>
            </ul>
          </div>

          <div>
            <p className="label mb-4 text-text-primary">Contact</p>
            <ul className="space-y-2 font-body text-sm">
              <li><a href={company.contact.phoneHref} className="hover:text-accent">{company.contact.phoneDisplay}</a></li>
              <li><a href={`mailto:${company.contact.email}`} className="hover:text-accent">{company.contact.email}</a></li>
              <li>{company.location.town}, {company.location.country}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-body text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {company.name}. All rights reserved.</span>
          <span className="text-text-muted">{company.domain}</span>
        </div>
      </div>
    </footer>
  );
}
