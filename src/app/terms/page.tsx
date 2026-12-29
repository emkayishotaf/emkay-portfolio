import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG } from "@/data/projects";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${SITE_CONFIG.brandName} portfolio at ${SITE_CONFIG.domain}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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

        <h1 className="heading-2 text-[#111111] mb-4">Terms of use</h1>
        <p className="caption-2 text-neutral-500 mb-8">
          Applies to {SITE_CONFIG.domain} operated by {SITE_CONFIG.brandName}.
        </p>

        <div className="space-y-6 rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-6 sm:p-8">
          <section>
            <h2 className="heading-5 text-[#111111] mb-2">
              Portfolio purpose
            </h2>
            <p className="body-6 text-neutral-600">
              This website showcases web applications engineered by{" "}
              {SITE_CONFIG.brandName}. Featured Vercel links are provided for
              demonstration and inspection of live work.
            </p>
          </section>

          <section>
            <h2 className="heading-5 text-[#111111] mb-2">
              Intellectual property
            </h2>
            <p className="body-6 text-neutral-600">
              All portfolio layout code, copy, and branding displayed on{" "}
              {SITE_CONFIG.domain} belong to {SITE_CONFIG.brandName} unless
              attributed to a client brand.
            </p>
          </section>

          <section>
            <h2 className="heading-5 text-[#111111] mb-2">Availability</h2>
            <p className="body-6 text-neutral-600">
              Preview deployments linked from this site may move to custom
              domains or receive updates at any time without prior notice.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
