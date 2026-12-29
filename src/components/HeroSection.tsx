"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Browser,
  CheckCircle,
  Clock,
  Globe,
} from "@phosphor-icons/react";
import { PORTFOLIO_PROJECTS, SITE_CONFIG } from "@/data/projects";
import { MagneticArrowButton } from "./motion/MagneticArrowButton";
import { TextReveal } from "./motion/TextReveal";
import { ScrollReveal } from "./motion/ScrollReveal";

/**
 * Hero Section (A2 + B5)
 * - Heading 1 capped at max-w-[680px], light theme text gradient (#000000 -> #666666), meaningful line breaks
 * - Subheadline capped at max-w-[680px]
 * - Single primary CTA above the fold (no competing CTAs)
 * - Proof signal directly below CTA
 * - Interactive flat minimal preview frame showing all 3 builds
 */
export function HeroSection() {
  const [selectedId, setSelectedId] = useState(PORTFOLIO_PROJECTS[0].id);
  const activeProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === selectedId) ??
    PORTFOLIO_PROJECTS[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-white pt-24 sm:pt-32 pb-16 sm:pb-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F7F7F7] px-3 py-1">
          <span
            className="h-2 w-2 rounded-full bg-[#111111]"
            aria-hidden="true"
          />
          <span className="caption-3 text-neutral-700">
            {SITE_CONFIG.brandName}
          </span>
          <span className="caption-5 text-neutral-400" aria-hidden="true">
            /
          </span>
          <span className="caption-4 text-neutral-600">{SITE_CONFIG.role}</span>
        </div>

        <div className="max-w-[680px]">
          <TextReveal
            id="hero-heading"
            as="h1"
            lines={[
              "Web applications built",
              "to launch on your domain.",
            ]}
            className="heading-1 mb-6"
            lineClassName="hero-heading-gradient pb-1"
          />

          <p className="body-3 text-neutral-600 max-w-[680px] mb-8">
            I design and engineer full stack Next.js applications for South
            African clinics, private chefs, and hospitality venues. Explore
            live builds hosted on Vercel today, structured to transition cleanly
            onto dedicated custom domains.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <MagneticArrowButton
              href="#work"
              label="Explore live work"
              variant="primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 caption-2 text-neutral-500">
            <span className="inline-flex items-center gap-2">
              <CheckCircle
                size={16}
                weight="fill"
                className="text-[#111111]"
                aria-hidden="true"
              />
              <span>Three featured Next.js applications</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe
                size={16}
                weight="regular"
                className="text-[#111111]"
                aria-hidden="true"
              />
              <span className="font-mono caption-4 text-neutral-700">
                {SITE_CONFIG.domain}
              </span>
            </span>
          </div>
        </div>

        {/* Hero Visual: Minimal interactive showcase frame (outer rounded-3xl 24px, p-4 16px -> inner rounded-lg 8px per B3) */}
        <ScrollReveal className="mt-12 sm:mt-16" delayMs={120}>
          <div className="rounded-3xl border border-neutral-200 bg-[#F7F7F7] p-4">
            <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
              {/* Browser top bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-[#F7F7F7] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Browser
                    size={16}
                    weight="regular"
                    className="text-neutral-600"
                    aria-hidden="true"
                  />
                  <span className="caption-4 text-neutral-700">
                    Live portfolio index
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Preview featured applications"
                  className="flex flex-wrap items-center gap-2"
                >
                  {PORTFOLIO_PROJECTS.map((project) => {
                    const isSelected = project.id === activeProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedId(project.id)}
                        className={`rounded-md px-3 py-1 caption-3 transition-colors duration-300 ease-weighted active:scale-[0.98] ${
                          isSelected
                            ? "bg-[#111111] text-white"
                            : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-[#111111]"
                        }`}
                      >
                        {project.category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active preview body */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8">
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-[#F7F7F7] px-2 py-1 caption-4 text-neutral-700">
                        {activeProject.liveUrl ? (
                          <CheckCircle
                            size={14}
                            weight="fill"
                            className="text-[#111111]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            size={14}
                            weight="regular"
                            className="text-neutral-500"
                            aria-hidden="true"
                          />
                        )}
                        <span>{activeProject.domainStatus}</span>
                      </span>
                      <span className="caption-4 text-neutral-500">
                        {activeProject.location}
                      </span>
                    </div>

                    <h2 className="heading-4 text-[#111111] mb-2">
                      {activeProject.name}
                    </h2>
                    <p className="body-6 text-neutral-600 mb-6">
                      {activeProject.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-neutral-200 bg-[#F7F7F7] px-2 py-1 caption-4 font-mono text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-4">
                  <div>
                    <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
                      Key capabilities
                    </p>
                    <ul className="space-y-2">
                      {activeProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 body-6 text-neutral-700"
                        >
                          <CheckCircle
                            size={16}
                            weight="regular"
                            className="mt-0.5 shrink-0 text-[#111111]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    {activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-between rounded-lg border border-neutral-300 bg-white px-3 py-2 button-sm text-[#111111] transition-colors duration-300 ease-weighted hover:border-[#111111] active:scale-[0.98]"
                      >
                        <span>Open live Vercel build</span>
                        <ArrowUpRight
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex w-full cursor-not-allowed items-center justify-between rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 button-sm text-neutral-400"
                      >
                        <span>Vercel preview pending</span>
                        <Clock size={16} weight="regular" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
