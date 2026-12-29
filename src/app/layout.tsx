import type { Metadata } from "next";
import localFont from "next/font/local";
import { FAQ_ITEMS, PORTFOLIO_PROJECTS, SITE_CONFIG } from "@/data/projects";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Portfolio of EmkayTheBigStepper, Full Stack Web Developer in South Africa. Explore live Next.js applications built for Dr. Kgomotso Mokoena (Brooklyn GP), Glen Kreates, and Ayoba Cafe.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.role}`,
    description:
      "Explore live full stack web applications built by EmkayTheBigStepper for healthcare, culinary, and hospitality brands in South Africa.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} portfolio preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.role}`,
    description:
      "Live full stack web applications built by EmkayTheBigStepper.",
    images: ["/og-image.svg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: SITE_CONFIG.brandName,
      jobTitle: SITE_CONFIG.role,
      url: SITE_CONFIG.siteUrl,
      homeLocation: {
        "@type": "Country",
        name: SITE_CONFIG.location,
      },
    },
    {
      "@type": "WebSite",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      description:
        "Portfolio showcasing full stack web applications by EmkayTheBigStepper.",
      hasPart: PORTFOLIO_PROJECTS.filter((p) => p.liveUrl).map((p) => ({
        "@type": "WebApplication",
        name: p.name,
        url: p.liveUrl,
        applicationCategory: p.category,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111111] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
