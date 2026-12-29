"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  FolderOpen,
  MapPin,
} from "@phosphor-icons/react";
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from "@/data/projects";
import { ScrollReveal } from "./motion/ScrollReveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Healthcare",
  "Culinary",
  "Hospitality",
];

/**
 * SmartDuke Spotlight Project Card + B3 Nested Radius + B4 Full Card Border
 * Outer card: rounded-3xl (24px), p-4 (16px) -> inner frame: rounded-lg (8px).
 */
function ProjectCard({ project }: { project: PortfolioProject }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-4 transition-all duration-500 ease-weighted hover:border-[#111111]"
      style={{
        transform: hovered ? "translate3d(0, -4px, 0)" : "translate3d(0, 0, 0)",
      }}
    >
      <div>
        {/* Inner preview surface — nested radius 24 - 16 = 8px (rounded-lg) */}
        <div className="rounded-lg border border-neutral-200 bg-[#F7F7F7] p-4 mb-4">
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="rounded-md border border-neutral-200 bg-white px-2 py-1 caption-3 text-[#111111]">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 caption-4 text-neutral-600">
              {project.liveUrl ? (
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
              <span>{project.domainStatus}</span>
            </span>
          </div>

          <div className="space-y-2">
            <p className="caption-4 text-neutral-500">{project.subtitle}</p>
            <h3 className="heading-5 text-[#111111]">{project.name}</h3>
            <p className="inline-flex items-center gap-1 caption-4 text-neutral-600">
              <MapPin size={14} weight="regular" aria-hidden="true" />
              <span>{project.location}</span>
            </p>
          </div>
        </div>

        <div className="px-2">
          <p className="body-6 text-neutral-600 mb-4">{project.summary}</p>
          <p className="body-5 text-[#111111] mb-4">{project.outcome}</p>

          <ul className="space-y-2 mb-6">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 caption-2 text-neutral-600"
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
      </div>

      <div className="px-2 pb-2">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-neutral-200 bg-[#F7F7F7] px-2 py-1 caption-4 font-mono text-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-between rounded-lg bg-[#111111] px-3 py-2 button-md text-white transition-colors duration-300 ease-weighted hover:bg-[#272727] active:scale-[0.98]"
          >
            <span>Launch Vercel app</span>
            <ArrowUpRight
              size={18}
              weight="bold"
              aria-hidden="true"
              className="transition-transform duration-300 ease-weighted group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex w-full cursor-not-allowed items-center justify-between rounded-lg border border-neutral-200 bg-[#F2F2F2] px-3 py-2 button-md text-neutral-400"
          >
            <span>Vercel link coming soon</span>
            <Clock size={18} weight="regular" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [isFiltering, setIsFiltering] = useState(false);

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (category: ProjectCategory) => {
    if (category === selectedCategory) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setSelectedCategory(category);
      return;
    }

    setIsFiltering(true);
    setSelectedCategory(category);
    window.setTimeout(() => setIsFiltering(false), 220);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-[#F7F7F7] border-y border-neutral-200 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[680px]">
              <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-3">
                Featured web applications
              </p>
              <h2 id="work-heading" className="heading-2 text-[#111111] mb-4">
                Live builds ready to inspect.
              </h2>
              <p className="body-3 text-neutral-600">
                Every application below runs on its own Vercel deployment while
                it prepares for a dedicated custom domain. Open any live build
                to test the interface directly.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter applications by industry"
              className="flex flex-wrap sm:flex-nowrap shrink-0 gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-3 py-2 button-sm transition-colors duration-300 ease-weighted active:scale-[0.98] ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-white text-neutral-700 border border-neutral-200 hover:border-[#111111] hover:text-[#111111]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {isFiltering ? (
          <div
            aria-label="Loading matching applications"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-3xl border border-neutral-200 bg-white p-4"
              >
                <div className="h-40 rounded-lg bg-[#F2F2F2] mb-4 animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-[#F2F2F2] mb-3 animate-pulse" />
                <div className="h-4 w-1/2 rounded bg-[#F2F2F2] mb-6 animate-pulse" />
                <div className="h-10 w-full rounded-lg bg-[#F2F2F2] animate-pulse" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-[#F7F7F7]">
              <FolderOpen
                size={24}
                weight="regular"
                className="text-neutral-600"
                aria-hidden="true"
              />
            </div>
            <h3 className="heading-5 text-[#111111] mb-2">
              No builds in this category yet
            </h3>
            <p className="body-6 text-neutral-600 mb-6">
              Select all categories to view every live web application hosted on
              this portfolio.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange("All")}
              className="rounded-lg bg-[#111111] px-3 py-2 button-md text-white transition-colors duration-300 ease-weighted hover:bg-[#272727] active:scale-[0.98]"
            >
              Show all applications
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} delayMs={index * 80}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
