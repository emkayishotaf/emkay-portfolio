import Link from "next/link";
import { SITE_CONFIG } from "@/data/projects";

export function Footer() {
  return (
    <footer className="bg-[#F7F7F7] border-t border-neutral-200 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-neutral-200">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#111111] rounded-lg transition-opacity duration-300 ease-weighted hover:opacity-75"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] text-white caption-3 font-mono">
                E
              </span>
              <span className="title-3 text-[#111111]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="caption-2 text-neutral-500 mt-2">
              {SITE_CONFIG.role} · {SITE_CONFIG.domain}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            <a
              href="#work"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              Live work
            </a>
            <a
              href="#benefits"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              Capabilities
            </a>
            <a
              href="#process"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              Process
            </a>
            <a
              href="#faq"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              FAQ
            </a>
            <Link
              href="/privacy"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="caption-1 text-neutral-600 hover:text-[#111111] transition-colors duration-300 ease-weighted"
            >
              Terms of use
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 caption-4 text-neutral-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p className="font-mono">{SITE_CONFIG.domain}</p>
        </div>
      </div>
    </footer>
  );
}
