import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG } from "@/data/projects";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-20">
      <div className="w-full max-w-[680px] rounded-3xl border border-neutral-200 bg-[#F7F7F7] p-4">
        <div className="rounded-lg border border-neutral-200 bg-white p-8">
          <p className="caption-3 font-mono text-neutral-500 mb-3">Error 404</p>
          <h1 className="heading-2 text-[#111111] mb-4">
            This page does not exist.
          </h1>
          <p className="body-3 text-neutral-600 mb-8">
            The address you followed is not available on {SITE_CONFIG.domain}.
            Return to the portfolio home page to explore live applications.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-3 py-2 button-md text-white transition-colors duration-300 ease-weighted hover:bg-[#272727] active:scale-[0.98]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
