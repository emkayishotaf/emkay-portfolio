export type ProjectCategory = "All" | "Healthcare" | "Culinary" | "Hospitality";

export interface PortfolioProject {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  summary: string;
  outcome: string;
  stack: string[];
  highlights: string[];
  liveUrl: string | null;
  domainStatus: string;
  displayHost: string;
  year: string;
}

export const SITE_CONFIG = {
  brandName: "EmkayTheBigStepper",
  role: "Full Stack Web Developer",
  domain: "emkayhotaf.co.za",
  siteUrl: "https://emkayhotaf.co.za",
  location: "South Africa",
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "dr-kgomotso-mokoena",
    name: "Dr. Kgomotso Mokoena (Brooklyn GP)",
    subtitle: "Brooklyn Family Care and Medical Centre",
    category: "Healthcare",
    location: "Brooklyn, Pretoria",
    summary:
      "Patient booking platform and practice portal for a Pretoria general practitioner, covering online consultation scheduling, medical aid selection, and clinic capacity controls.",
    outcome:
      "Patients pick open slots online while reception manages the daily timeline from a protected dashboard.",
    stack: ["Next.js", "TypeScript", "Postgres", "Resend"],
    highlights: [
      "Real time slot availability across six consultation types",
      "Medical aid capture and automated email confirmations",
      "Staff timeline, walk in entry, and operating hours controls",
    ],
    liveUrl: "https://pretoria-gp-booking.vercel.app",
    domainStatus: "Live on Vercel",
    displayHost: "Vercel preview build",
    year: "2026",
  },
  {
    id: "glen-kreates",
    name: "Glen Kreates",
    subtitle: "Private Chef and Bespoke Dining",
    category: "Culinary",
    location: "Johannesburg and Pretoria",
    summary:
      "Editorial brand site and dining showcase for private chef Glen Kosabo Skosana, structured around custom tasting menus, culinary masterclasses, and private booking inquiries.",
    outcome:
      "Presents culinary craftsmanship in a focused storefront that turns visitors into private dining bookings.",
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Tailwind CSS"],
    highlights: [
      "Bespoke tasting menu and dining experience catalogue",
      "Private event inquiry flow for home dining and catering",
      "Responsive gallery built for fast mobile browsing",
    ],
    liveUrl: "https://glen-kreates.vercel.app",
    domainStatus: "Live on Vercel",
    displayHost: "Vercel preview build",
    year: "2026",
  },
  {
    id: "ayoba-cafe",
    name: "Ayoba Cafe",
    subtitle: "Shisanyama Menu and Table Ordering",
    category: "Hospitality",
    location: "Sunnyside, Pretoria",
    summary:
      "Mobile first digital menu and concierge table ordering web app for Ayoba Cafe Shisanyama, featuring wood fired braai boards, prime cuts, chilled ciders, and VIP bottle service.",
    outcome:
      "Replaces static paper menus with an interactive table catalogue built for quick browsing on phones.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Structured digital menu for braai boards and prime cuts",
      "VIP bottle service selection and concierge ordering flow",
      "Fast dark surface UI tuned for mobile dining rooms",
    ],
    liveUrl: null,
    domainStatus: "Vercel preview queued",
    displayHost: "Awaiting Vercel link",
    year: "2026",
  },
];

export interface BenefitItem {
  id: string;
  title: string;
  detail: string;
  proof: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    id: "live-preview-first",
    title: "Test your real app before going live",
    detail:
      "Every project ships to a live Vercel preview link first so you can click every screen on your own phone before attaching a custom domain.",
    proof: "Used across Dr. Kgomotso Mokoena and Glen Kreates",
  },
  {
    id: "full-stack-foundations",
    title: "Real databases and bookings, not static brochures",
    detail:
      "Pages connect directly to Postgres storage, availability logic, and transactional email so visitors complete real actions instead of leaving messages.",
    proof: "Built with Next.js, TypeScript, and Postgres",
  },
  {
    id: "clean-domain-handover",
    title: "Move from Vercel preview to your own domain cleanly",
    detail:
      "Each application lives as its own independent deployment, ready to switch from a Vercel preview address to a dedicated .co.za domain in minutes.",
    proof: "Zero rebuild needed when your domain is ready",
  },
  {
    id: "search-and-mobile-ready",
    title: "Structured for Google search and mobile screens",
    detail:
      "Semantic HTML, sitemaps, structured data, and 390px mobile checks are built into every release so customers find and use your site on any device.",
    proof: "Clean metadata, sitemap, and fast static delivery",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Define the core flow",
    summary:
      "Map the primary action your visitors need to take, whether booking a consultation, browsing a tasting menu, or ordering at a table.",
    deliverable: "Clear page structure and data model",
  },
  {
    number: "02",
    title: "Build and test on Vercel",
    summary:
      "Develop the frontend interface, backend API routes, and database layer together, then publish a live Vercel link for testing on desktop and mobile.",
    deliverable: "Interactive Vercel preview URL",
  },
  {
    number: "03",
    title: "Connect your domain and index on Google",
    summary:
      "Point your custom domain DNS records to the live deployment, enable automatic HTTPS, and submit your sitemap to Google Search Console.",
    deliverable: "Production site live on your domain",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Why do featured apps open on Vercel preview addresses first?",
    answer:
      "Hosting each app on its own Vercel address lets you inspect live performance, bookings, and mobile layouts immediately while keeping every project isolated and ready for its own custom domain later.",
  },
  {
    question: "What happens when a featured project gets its own domain?",
    answer:
      "The custom domain connects directly to that project on Vercel with automatic HTTPS, and the portfolio card updates to point to the new domain with no downtime or code rewrite.",
  },
  {
    question: "What stack does EmkayTheBigStepper build with?",
    answer:
      "Every featured project runs on Next.js, React, and TypeScript, paired with Tailwind CSS for the interface, Postgres or Neon for data storage, and Resend for transactional emails where needed.",
  },
  {
    question: "Are the sites built for mobile visitors?",
    answer:
      "Yes. Layouts are checked down to 390px phone widths with touch safe spacing, readable typography, and zero horizontal overflow so customers can browse or book comfortably on their phones.",
  },
  {
    question: "How do these websites appear on Google Search?",
    answer:
      "Each production site ships with clean page titles, meta descriptions, canonical URLs, a robots file, an XML sitemap, and structured data, then registers in Google Search Console for indexing.",
  },
  {
    question: "Can existing projects be updated after launch?",
    answer:
      "Yes. Because every site is version controlled and deployed through Vercel, new sections, services, prices, or domain changes roll out automatically whenever updates are pushed.",
  },
];
