"use client";

import { ShieldCheck, UserCircle } from "@phosphor-icons/react";
import { SITE_CONFIG } from "@/data/projects";
import { MagneticArrowButton } from "./motion/MagneticArrowButton";
import { ScrollReveal } from "./motion/ScrollReveal";

/**
 * Contact & Final CTA Section (A2 Risk Reversal + Final CTA matching top CTA)
 * Under Contact info, shows strictly the developer name (EmkayTheBigStepper) as requested.
 */
export function ContactCtaSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Outer rounded-3xl (24px), p-4 (16px) -> inner rounded-lg (8px) per B3 */}
          <div className="rounded-3xl border border-neutral-200 bg-[#F7F7F7] p-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-lg border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="max-w-[680px]">
                  <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
                    Built to test before launch
                  </p>
                  <h2
                    id="contact-heading"
                    className="heading-3 text-[#111111] mb-4"
                  >
                    Inspect every build live before moving to a custom domain.
                  </h2>
                  <p className="body-3 text-neutral-600 mb-6">
                    Every project on this portfolio ships to a working preview
                    first so you can verify performance, mobile layout, and
                    real user flows with zero guesswork.
                  </p>

                  <div className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-[#F7F7F7] px-3 py-2 caption-2 text-neutral-700 mb-6">
                    <ShieldCheck
                      size={18}
                      weight="fill"
                      className="shrink-0 text-[#111111]"
                      aria-hidden="true"
                    />
                    <span>
                      Live Vercel preview verified before any custom domain
                      cutover
                    </span>
                  </div>
                </div>

                <div>
                  <MagneticArrowButton
                    href="#work"
                    label="Explore live work"
                    variant="primary"
                  />
                </div>
              </div>

              <aside
                aria-label="Contact information"
                className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-6"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#111111]">
                    <UserCircle size={22} weight="regular" aria-hidden="true" />
                  </div>
                  <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-2">
                    Contact
                  </p>
                  <p className="heading-4 text-[#111111] mb-2">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="body-6 text-neutral-600">{SITE_CONFIG.role}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-200">
                  <p className="caption-4 text-neutral-500 mb-1">
                    Primary domain
                  </p>
                  <p className="title-4 font-mono text-[#111111]">
                    {SITE_CONFIG.domain}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
