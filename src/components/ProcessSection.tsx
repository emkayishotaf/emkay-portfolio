"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { PROCESS_STEPS } from "@/data/projects";
import { ScrollReveal } from "./motion/ScrollReveal";

/**
 * SmartDuke Scroll Timeline — 3 step process with scroll drawn progress rail (scaleY).
 */
export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [lineScale, setLineScale] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setLineScale(1);
      return;
    }

    let rafId = 0;

    const updateLine = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.72 - rect.top) / Math.max(rect.height, 1);
      setLineScale(Math.min(1, Math.max(0, progress)));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateLine);
      }
    };

    updateLine();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-[680px] mb-12">
            <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
              How it works
            </p>
            <h2 id="process-heading" className="heading-2 text-[#111111] mb-4">
              From idea to live domain in three steps.
            </h2>
            <p className="body-3 text-neutral-600">
              Every project follows a clear sequence so you always see working
              software early and connect your custom domain without guesswork.
            </p>
          </div>
        </ScrollReveal>

        <div ref={containerRef} className="relative">
          {/* Vertical scroll progress line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-6 bottom-6 w-0.5 bg-neutral-200 overflow-hidden"
          >
            <div
              className="h-full w-full origin-top bg-[#111111]"
              style={{
                transform: `scaleY(${lineScale})`,
                transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>

          <ol className="space-y-6">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.number}>
                <ScrollReveal delayMs={index * 90}>
                  <div className="relative md:pl-16">
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute left-2 top-6 h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white caption-3 font-mono text-[#111111]"
                    >
                      {step.number}
                    </span>

                    <div className="rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-6 transition-colors duration-300 ease-weighted hover:border-[#111111]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="md:hidden caption-3 font-mono text-neutral-500">
                          Step {step.number}
                        </span>
                        <h3 className="heading-5 text-[#111111]">
                          {step.title}
                        </h3>
                        <span className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 caption-4 text-neutral-700">
                          <CheckCircle
                            size={14}
                            weight="fill"
                            className="text-[#111111]"
                            aria-hidden="true"
                          />
                          <span>{step.deliverable}</span>
                        </span>
                      </div>
                      <p className="body-6 text-neutral-600 max-w-[680px]">
                        {step.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
