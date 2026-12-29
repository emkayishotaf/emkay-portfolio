import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG } from "@/data/projects";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.brandName} portfolio at ${SITE_CONFIG.domain}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-[#F7F7F7] px-3 py-2 button-sm text-[#111111] mb-8 transition-colors duration-300 ease-weighted hover:border-[#111111]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <h1 className="heading-2 text-[#111111] mb-4">Privacy policy</h1>
        <p className="caption-2 text-neutral-500 mb-8">
          Applies to {SITE_CONFIG.domain} operated by {SITE_CONFIG.brandName}.
        </p>

        <div className="space-y-6 rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-6 sm:p-8">
          <section>
            <h2 className="heading-5 text-[#111111] mb-2">
              Information collected
            </h2>
            <p className="body-6 text-neutral-600">
              This portfolio site does not collect personal form submissions,
              account credentials, or payment details. Standard server logs
              provided by the hosting platform may record basic request
              metadata for reliability and security.
            </p>
          </section>

          <section>
            <h2 className="heading-5 text-[#111111] mb-2">
              External project links
            </h2>
            <p className="body-6 text-neutral-600">
              Links from this portfolio open independent web applications hosted
              on Vercel or their own custom domains. Each linked application
              operates under its own privacy practices and data handling rules.
            </p>
          </section>

          <section>
            <h2 className="heading-5 text-[#111111] mb-2">Cookies</h2>
            <p className="body-6 text-neutral-600">
              This portfolio does not set advertising or tracking cookies.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
