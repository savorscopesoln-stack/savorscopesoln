"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Button from "./Button";
import { pillars, company } from "@/content/site";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open || !isHome;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-border bg-bg/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt={`${company.name} logo`} width={34} height={34} className="h-8 w-8 rounded-full" priority />
          <span className="font-display text-base font-bold leading-tight tracking-tight text-text-primary">
            SAVOR SCOPE
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">Soln.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <div className="relative" onMouseEnter={() => setSolutionsOpen(true)} onMouseLeave={() => setSolutionsOpen(false)}>
            <Link href="/services" className="flex items-center gap-1 font-body text-sm font-medium text-text-primary hover:text-accent">
              Services
              <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            {solutionsOpen && (
              <div className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-4">
                <div className="grid grid-cols-3 gap-4 rounded-md border border-border bg-surface-card p-6 shadow-lift">
                  {pillars.map((p) => (
                    <Link key={p.key} href={p.href} className="rounded-sm p-3 hover:bg-white/5">
                      <span className="label text-accent">{p.name}</span>
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-text-muted">{p.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="font-body text-sm font-medium text-text-primary hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/quote" variant="primary">Let&rsquo;s Talk →</Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border-strong text-text-primary md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-bg md:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
            <Link href="/services" onClick={() => setOpen(false)} className="rounded-md px-2 py-3 font-body text-base font-medium text-text-primary hover:bg-white/5">Services</Link>
            {pillars.map((p) => (
              <Link key={p.key} href={p.href} onClick={() => setOpen(false)} className="rounded-md px-6 py-2 font-body text-sm text-text-muted hover:bg-white/5">{p.name}</Link>
            ))}
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-3 font-body text-base font-medium text-text-primary hover:bg-white/5">
                {item.label}
              </Link>
            ))}
            <Button href="/quote" variant="primary" className="mt-3 w-full">Let&rsquo;s Talk →</Button>
          </nav>
        </div>
      )}
    </header>
  );
}
