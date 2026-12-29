"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { FAQ_ITEMS } from "@/data/projects";
import { ScrollReveal } from "./motion/ScrollReveal";

/**
 * FAQ Section (A2 + A7 AEO) + SmartDuke Icon Morph accordion toggle
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F7F7F7] border-y border-neutral-200 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
              Frequently asked questions
            </p>
            <h2 id="faq-heading" className="heading-2 text-[#111111] mb-4">
              Clear answers on builds, previews, and domains.
            </h2>
            <p className="body-3 text-neutral-600">
              How featured applications run on Vercel previews first and move
              onto custom domains when ready.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;
            return (
              <ScrollReveal key={item.question} delayMs={index * 45}>
                <div className="rounded-2xl border border-neutral-200 bg-white transition-colors duration-300 ease-weighted hover:border-neutral-400">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left rounded-2xl active:scale-[0.99]"
                    >
                      <span className="title-2 text-[#111111]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-[#F7F7F7] text-[#111111]"
                      >
                        <Plus
                          size={16}
                          weight="bold"
                          style={{
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                            transition:
                              "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-6"
                    >
                      <p className="body-6 text-neutral-600 max-w-[680px]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
