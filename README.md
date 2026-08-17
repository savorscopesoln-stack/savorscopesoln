# SavorScope Soln — Homepage

Next.js 15 (App Router) + Tailwind CSS + TypeScript.

## This session: Streaming AI-answer demo integrated

Added `components/ui/streaming-text.tsx` — an animated, self-looping demo of a
streaming AI-answer UI (words resolving in, an inline source citation, action
icons, an expandable source list, follow-up prompts) — wired into the
**Digital** services page (`app/services/digital/page.tsx`) via a new
`components/AIDemo.tsx` wrapper, under the heading "An example of what we build".

Notes on how it was adapted into this codebase, since it wasn't handed a
shadcn/Tailwind-4 project to begin with:

- **No shadcn structure existed** (no `components.json`, no `components/ui`).
  Created `components/ui/` per convention and placed the component there,
  rather than skipping the folder — keeps the door open if more shadcn-style
  components get added later, and matches what any shadcn CLI tooling expects.
- **Project is Tailwind 3.4.4, not Tailwind 4** — skipped the `@import
  "tailwindcss"` / `@import "tw-animate-css"` lines from the original snippet
  (this project already has `@tailwind base/components/utilities` from setup)
  and added the three keyframes as plain CSS in `app/globals.css` instead.
- **Color tokens were scoped, not merged into `:root`.** The component ships
  its own light "product UI" palette (`--ink`, `--surface`, `--inset`, etc.)
  which would clash with this site's dark `#080A0D` / lime `#B7F34A` theme if
  applied globally — most importantly, its `--surface: #ffffff` would have
  collided with this project's existing dark `surface` color token. Scoped
  everything under `.streaming-text-scope` in `globals.css` instead, and the
  component's custom utility names (`bg-inset`, `text-ink`, `shadow-hairline`,
  etc.) were converted to Tailwind arbitrary-value syntax (`bg-[var(--inset)]`)
  so nothing needed registering in `tailwind.config.ts` at all.
- **Presented as a framed mockup**, not a raw drop-in — `AIDemo.tsx` wraps it
  in a card with macOS-style window chrome and a "live preview" label, the
  same way product screenshots stay in their own light chrome on a dark
  marketing page, rather than the light UI fighting the page's dark theme.
- **Fixed two invalid Tailwind classes** in the original snippet: `h-4.5` and
  `max-w-95` aren't on Tailwind's default spacing scale (it jumps 4 → 5, and
  there's no 95 step) — changed to `h-[18px]` and `max-w-sm` respectively.
- **Next.js bumped 15.5.9 → 15.5.23** to pick up the July 2026 security
  patches. One remaining `npm audit` finding (a `sharp`/libvips CVE) only
  resolves by moving to Next 16, a breaking major-version change — left as a
  follow-up rather than forced silently.

Verified: `npm install` and `npm run build` both pass cleanly (16 routes,
including `/services/digital`).

## Design direction: kuemmerlein.de

The visual language was rebuilt to closely mirror
[kuemmerlein.de](https://www.kuemmerlein.de/)'s editorial style:

- **Light, warm-paper background** (`#F7F4EC`) instead of the previous
  dark-first theme — dark (`ink`, near-black) is now reserved for the
  footer and the CTA band, the same restrained way Kümmerlein uses it.
- **One pale accent color** (`#F2E96B`, an acid yellow close to
  Kümmerlein's `#F7F788` brand yellow) used sparingly: primary buttons, the
  headline highlight, tag pills, the aperture-motif visual.
- **Oversized, tight-tracked display headline** with a small uppercase
  mono "eyebrow" label above it (`Hero.tsx`), then a full-bleed visual
  band below the fold — mirroring Kümmerlein's hero → big image pattern.
- **Mega-menu navigation** (`Header.tsx`) — "Services" expands into a
  dropdown panel on hover, the same pattern as Kümmerlein's
  "Expertise"/"Tätigkeitsfelder" mega-menu.
- **Hairline-divided sections** with thin `1px` rules and a
  1-`col`-grid-gap card layout (`Services.tsx`, `PortfolioCategories.tsx`)
  echoing Kümmerlein's team/insight-card grids.
- **Numbered benefit list** (`WhyUs.tsx`) mirrors the
  "Warum mit uns arbeiten?" bullet section.
- **Text-link-with-arrow CTAs** (`Button.tsx`'s new `link` variant) for
  secondary calls to action, matching Kümmerlein's underlined
  "Mehr erfahren →" links.
- The real Korista homepage screenshot supplied this session now replaces

  the previous "screenshot pending" placeholder in `FeaturedProject.tsx`
  (`public/korista-screenshot.png`), and the SavorScope Soln logo now
  appears in the header and footer (`public/logo.png`).

## Cinematic pass (framer-motion)

Added `framer-motion` and a `components/Reveal.tsx` scroll-reveal wrapper,
used across every section, plus:

- **Hero** is now full-viewport, sits *behind* a transparent sticky header
  (`Header.tsx` swaps from transparent/light-text to solid-paper/dark-text
  once you scroll past it — see the `scrolled` state), with a staggered
  line-by-line headline reveal, a slowly-rotating aperture-blade SVG, a
  radial vignette, and a scroll cue at the bottom.
- **CtaBanner** reuses the same aperture/vignette treatment as a second,
  smaller cinematic beat near the end of the page.
- Buttons get a subtle scale on hover/press instead of a flat color swap.

This targets the same "premium, considered, motion-led" feeling that
polished dark-themed portfolio sites (e.g. luxury interior-design/
architecture studios) lean on — full-bleed hero, restrained scroll reveals,
generous negative space — without copying any specific site's exact layout
or content, since that page's markup wasn't inspectable from this
environment (JS-rendered, no screenshot access).

No stats, testimonials, team photos, client logos or social links were
invented to fill out the Kümmerlein-style sections that normally carry
them (news grid, awards strip, team wall) — those sections were adapted
or omitted rather than fabricated, per the brief's existing rule against
inventing facts.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. First run needs internet access — the
display/body/mono fonts load from Google Fonts at build time.

To ship it:

```bash
npm run build
npm run start
```

## What's here

This is **Phase 1–2 of the brief**: the design system and the full homepage
— Hero, Services marketplace, the Korista featured project, Portfolio
categories, About, Why Us, Process, Industries, Contact, Footer. Per the
brief's own phased plan (`## 57. DEVELOPMENT WORKFLOW`), later phases —
individual service detail pages, the interactive lightbox gallery, video
showcase, and a full Korista case-study sub-page — aren't built yet.

## Design system

Tokens live in `tailwind.config.ts`:

- **Color** — `ink` (near-black, primary dark surface), `paper` (off-white,
  used for rhythm-break sections), `accent` (electric violet — the one
  strong brand color, used sparingly per the brief), `surface` (dark cards).
- **Type** — Space Grotesk (headings), Inter (body), Space Mono (category
  labels/tags).
- **Signature motif** — `components/ViewfinderFrame.tsx`, corner brackets
  echoing a camera focus frame / video crop guide / CCTV targeting reticle —
  one visual language for all three disciplines. Used on the hero visual
  and on hover for the featured project.

## Content & facts — read before editing

All company facts live in `content/site.ts`. Per the brief's explicit
rules, **nothing here is invented**:

- Company name, domain, location, phone (0708 903 949) and email
  (savorscopesoln@gmail.com) are exactly as given.
- **Services** (Photography, Videography, Graphic Design, Web Development,
  CCTV & Security, Digital Solutions) use the descriptions given in the
  brief verbatim.
- **No statistics, testimonials, clients, awards, or certifications are
  included anywhere** — none were supplied, and the brief explicitly
  forbids inventing them (`## 43`, `## 44`, `## 45`). The Portfolio
  Categories section shows an honest "coming soon" state for every
  category except Web Development.

## Featured project — Korista

`content/site.ts` → `featuredProject`. I verified `https://korista.vercel.app/`
is live before wiring up the "Visit Website" button — it opens in a new tab
and actually works. **No real screenshot is included** — this sandbox's
network couldn't reach the live URL to capture one, so the case-study card
shows a browser-chrome mockup with an "Add photo" placeholder instead of a
fabricated image. Drop a real screenshot into `public/` and swap it in
`components/FeaturedProject.tsx` whenever convenient.

## Quote form

`components/Contact.tsx` sends project inquiries two ways, no backend
required:
- **Send via WhatsApp** (primary) — opens WhatsApp with the form pre-filled,
  addressed to 0708 903 949.
- **Email Instead** — opens the visitor's email client, addressed to
  savorscopesoln@gmail.com.

Per the brief (`## 24`), this makes the integration point obvious for a
future backend/email service without requiring one now.

## Next steps

In the order the brief itself suggests: reusable portfolio/catalogue system
with filtering (`## 12`), the fullscreen lightbox viewer (`## 13`), video
showcase (`## 15`), individual service detail pages (`## 27`), and the full
Korista case-study page (`## 19`, `## 52`).
