// ---------------------------------------------------------------------------
// SITE CONTENT CONFIG
// ---------------------------------------------------------------------------
// Real facts only — company name, domain, location, phone and email are as
// given in the brief. No statistics, testimonials, clients, awards,
// certifications or prices are invented anywhere on this site. Where real
// data isn't available yet, structures are left as clearly-labelled
// placeholders rather than filled with fabricated content — see
// PORTFOLIO PLACEHOLDERS and STORE CATALOGUE below.
// ---------------------------------------------------------------------------

export const company = {
  name: "SavorScope Soln",
  domain: "savorscopesoln.co.ke",
  tagline: "We create. Capture. Connect. Secure.",
  location: { town: "Kisii", country: "Kenya" },
  contact: {
    phoneDisplay: "0708 903 949",
    phoneHref: "tel:+254708903949",
    whatsappHref: "https://wa.me/254708903949",
    whatsappNumber: "254708903949",
    email: "savorscopesoln@gmail.com",
  },
};

// ---------------------------------------------------------------------------
// THREE PILLARS — Creative / Digital / Security
// ---------------------------------------------------------------------------
export type PillarKey = "creative" | "digital" | "security";

export type Pillar = {
  key: PillarKey;
  name: string;
  tagline: string;
  description: string;
  services: { name: string; description: string; includes: string[] }[];
  href: string;
};

export const pillars: Pillar[] = [
  {
    key: "creative",
    name: "Creative",
    tagline: "Turn ideas into visual experiences.",
    description:
      "Photography, video and design work that makes a brand, event or product worth looking at twice.",
    href: "/services/creative",
    services: [
      {
        name: "Photography",
        description: "Events, portraits, corporate, product and institutional photography.",
        includes: ["Events", "Portraits", "Corporate", "Product", "Institutional", "Outdoor"],
      },
      {
        name: "Videography",
        description: "Event coverage, promotional video and visual storytelling.",
        includes: ["Event coverage", "Promotional video", "Visual storytelling"],
      },
      {
        name: "Graphic Design",
        description: "Posters, social media graphics and marketing materials.",
        includes: ["Posters", "Social media graphics", "Marketing materials"],
      },
      {
        name: "Branding",
        description: "Visual identity that gives a business or organization a consistent look.",
        includes: ["Logos", "Visual identity", "Brand guidelines"],
      },
      {
        name: "Content Creation",
        description: "Ongoing photo and video content for social and digital channels.",
        includes: ["Social content", "Campaign content"],
      },
    ],
  },
  {
    key: "digital",
    name: "Digital",
    tagline: "Build digital products that actually work.",
    description:
      "Websites, web applications and business systems built for organizations that need more than a template.",
    href: "/services/digital",
    services: [
      {
        name: "Website Design & Development",
        description: "Landing pages, business websites, institutional websites and e-commerce.",
        includes: ["Landing pages", "Business websites", "Institutional websites", "E-commerce"],
      },
      {
        name: "Web Applications",
        description: "Dashboards, booking systems, management systems and custom platforms.",
        includes: ["Dashboards", "Booking systems", "Custom platforms"],
      },
      {
        name: "Business & Institutional Digital Systems",
        description: "School and business systems, attendance, analytics and automation.",
        includes: ["School systems", "Business management", "Attendance", "Automation"],
      },
    ],
  },
  {
    key: "security",
    name: "Security",
    tagline: "Protect what you've built.",
    description:
      "CCTV installation, surveillance and access control for homes, businesses and institutions.",
    href: "/services/security",
    services: [
      {
        name: "CCTV Installation",
        description: "Site assessment, camera placement, installation and configuration.",
        includes: ["Site assessment", "Camera placement", "Installation", "Configuration"],
      },
      {
        name: "Surveillance & Remote Monitoring",
        description: "Remote monitoring setup so you can check in from anywhere.",
        includes: ["Remote viewing", "Recording setup"],
      },
      {
        name: "Access Control",
        description: "Entry management and authentication for controlled spaces.",
        includes: ["Entry management", "Authentication"],
      },
      {
        name: "Maintenance & Support",
        description: "Troubleshooting, upgrades and ongoing system maintenance.",
        includes: ["Troubleshooting", "Upgrades", "Maintenance"],
      },
    ],
  },
];

// Flat services list — kept for search/footer/nav convenience.
export type ServiceKey =
  | "photography"
  | "videography"
  | "graphic-design"
  | "branding"
  | "web-development"
  | "web-applications"
  | "digital-systems"
  | "cctv"
  | "access-control";

export const services: { key: ServiceKey; name: string; href: string; pillar: PillarKey }[] = [
  { key: "photography", name: "Photography", href: "/services/creative", pillar: "creative" },
  { key: "videography", name: "Videography", href: "/services/creative", pillar: "creative" },
  { key: "graphic-design", name: "Graphic Design", href: "/services/creative", pillar: "creative" },
  { key: "branding", name: "Branding", href: "/services/creative", pillar: "creative" },
  { key: "web-development", name: "Website Design & Development", href: "/services/digital", pillar: "digital" },
  { key: "web-applications", name: "Web Applications", href: "/services/digital", pillar: "digital" },
  { key: "digital-systems", name: "Digital Systems", href: "/services/digital", pillar: "digital" },
  { key: "cctv", name: "CCTV & Surveillance", href: "/services/security", pillar: "security" },
  { key: "access-control", name: "Access Control", href: "/services/security", pillar: "security" },
];

export const whyUs = [
  { title: "Creative Thinking", body: "We don't just deliver files — we help turn ideas into compelling experiences." },
  { title: "Technology", body: "We combine creative work with modern digital technology." },
  { title: "One Partner", body: "Access multiple creative, digital and security services from one company." },
  { title: "Personalized Solutions", body: "Projects are tailored to your goals and requirements." },
  { title: "Professional Delivery", body: "Clear communication, quality control and professional presentation." },
];

export const process = [
  { step: "01", title: "Discover", body: "We understand the problem." },
  { step: "02", title: "Plan", body: "We define the right creative, digital or security solution." },
  { step: "03", title: "Create", body: "We design, develop, photograph, film or install." },
  { step: "04", title: "Refine", body: "We test, review and improve with your feedback." },
  { step: "05", title: "Deliver", body: "We launch, hand over and support." },
];

export const industries = [
  "Businesses", "Schools", "Colleges", "Churches", "NGOs", "Events",
  "Personal Brands", "Startups", "Institutions", "Retail", "Hospitality", "Professional Organizations",
];

// ---------------------------------------------------------------------------
// FEATURED / PORTFOLIO
// ---------------------------------------------------------------------------
// Confirmed, real portfolio projects only. Verified live at the URLs below —
// do not add further projects, clients or results without a real, confirmed
// source. "stats" and other on-site figures are content that appears on the
// client's own live site, not claims SavorScope makes about itself.
export type Project = {
  slug: string;
  title: string;
  pillar: PillarKey;
  category: string;
  description: string;
  challenge: string;
  approach: string;
  solutionSummary: string;
  url: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "korista",
    title: "Korista",
    pillar: "digital",
    category: "Website Design & Development",
    description:
      "A printing, branding and digital-services business website, built from the ground up — homepage, service catalogue, and a training-college section.",
    challenge:
      "Korista needed a single website that could present printing, branding and digital services alongside an affiliated training college, without the site feeling scattered.",
    approach:
      "We structured the site around clear service categories and built a dedicated section for the training college, so each audience finds what they need quickly.",
    solutionSummary:
      "A homepage, full service catalogue and training-college section, built and shipped end to end.",
    url: "https://korista.vercel.app/",
    image: "/korista-screenshot.png",
  },
  {
    slug: "asumbi-ttc",
    title: "Asumbi TTC",
    pillar: "digital",
    category: "Institutional Website Design & Development",
    description:
      "A full institutional website for Asumbi Teachers Training College, Homa Bay County — admissions, academics, campus life and news in one multi-page site.",
    challenge:
      "A teachers' training college founded in 1968 needed a modern web presence that could carry its academic departments, admissions process, campus news and history without feeling like a generic school template.",
    approach:
      "We built a multi-page site (Academics, About, Admissions, News, Contact) with dedicated sections for departments, the college's founding story, campus life and a news feed — giving prospective students, parents and staff a clear path through the institution.",
    solutionSummary:
      "A multi-page institutional website covering academics, admissions, history, campus life and news, with an application pathway to the admissions process.",
    url: "https://asumbi-website.vercel.app/",
    image: "/asumbi-ttc-screenshot.png",
  },
  {
    slug: "asumbi-smart-campus",
    title: "Asumbi TTC Smart Campus",
    pillar: "digital",
    category: "Web Application / School Management System",
    description:
      "A school management dashboard (EduAdmin) for Asumbi Teachers Training College — student, teacher, marks, attendance and graduation records in one live system.",
    challenge:
      "Alongside its public website, Asumbi TTC needed an internal system to manage students, teachers, marks, attendance, meals and graduation records without juggling spreadsheets.",
    approach:
      "We built a dashboard-driven management system with modules for registration, students, teachers, marks, assessments, reports, attendance and graduation, plus a data manager for bulk uploads via templates.",
    solutionSummary:
      "A live school management dashboard covering students, teachers, marks, attendance, meals and graduation records, with bulk data import/export.",
    url: "https://asumbi.vercel.app",
    image: "/asumbi-smartcampus-screenshot.png",
  },
];

// Placeholder portfolio slots for the two pillars without a confirmed public
// project yet. These are intentionally NOT filled with invented case studies
// — per brief §43/§57, empty content stays empty (or clearly marked) rather
// than fabricated. Replace with real projects as they're confirmed.
export const portfolioPlaceholders: { pillar: PillarKey; label: string }[] = [
  { pillar: "creative", label: "Creative work — coming soon" },
  { pillar: "security", label: "Security installation — coming soon" },
];

// ---------------------------------------------------------------------------
// STORE / CATALOGUE
// ---------------------------------------------------------------------------
// No prices are listed since none were supplied — every item routes to a
// quote request rather than a fabricated price tag.
export type StoreItem = {
  slug: string;
  pillar: PillarKey;
  name: string;
  description: string;
  includes: string[];
};

export const storeItems: StoreItem[] = [
  { slug: "photography-package", pillar: "creative", name: "Photography", description: "Event, portrait, product or corporate photography, scoped to your shoot.", includes: ["Shoot day", "Edited images", "Digital delivery"] },
  { slug: "videography-package", pillar: "creative", name: "Videography", description: "Event coverage or promotional video, from filming to final edit.", includes: ["Filming", "Editing", "Final export"] },
  { slug: "design-package", pillar: "creative", name: "Graphic Design", description: "Posters, social graphics and marketing materials for a campaign or brand.", includes: ["Concept", "Design", "Source files"] },
  { slug: "branding-package", pillar: "creative", name: "Branding", description: "Logo and visual identity for a new or refreshed brand.", includes: ["Logo", "Identity guide", "Brand assets"] },
  { slug: "website-package", pillar: "digital", name: "Website", description: "A business, institutional or landing page website, designed and built.", includes: ["Design", "Development", "Launch"] },
  { slug: "webapp-package", pillar: "digital", name: "Web Application", description: "A custom dashboard, booking system or management platform.", includes: ["Scoping", "Build", "Deployment"] },
  { slug: "digital-systems-package", pillar: "digital", name: "Digital Systems", description: "School, business or institutional digital systems built around your process.", includes: ["Process mapping", "Build", "Training"] },
  { slug: "cctv-package", pillar: "security", name: "CCTV Installation", description: "Camera installation and configuration, scoped to your site.", includes: ["Site assessment", "Installation", "Configuration"] },
  { slug: "access-control-package", pillar: "security", name: "Access Control", description: "Entry management and authentication for a controlled space.", includes: ["Assessment", "Installation", "Handover"] },
  { slug: "maintenance-package", pillar: "security", name: "Security Maintenance", description: "Ongoing troubleshooting, upgrades and support for existing systems.", includes: ["Troubleshooting", "Upgrades", "Support"] },
];

// No testimonials are included — none have been supplied, and per brief §30
// this component is built but left empty rather than fabricated.
export const testimonials: { quote: string; name: string; organization: string; service: string }[] = [];
