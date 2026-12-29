"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface TaglineRevealProps {
  lines: string[];
  eyebrow: string;
}

/**
 * Mandatory B11 Tagline Reveal + SmartDuke Scroll-Lit Paragraph
 * - Starts at muted ~28% opacity
 * - Activates word by word in reading order as it crosses the viewport trigger line
 * - Throttled through requestAnimationFrame (never unthrottled scroll work)
 * - Renders at full color immediately under prefers-reduced-motion
 */
export function TaglineReveal({ lines, eyebrow }: TaglineRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const flatWords = useMemo(() => {
    const list: { word: string; lineIndex: number; globalIndex: number }[] = [];
    let count = 0;
    lines.forEach((line, lineIndex) => {
      line.split(" ").forEach((word) => {
        list.push({ word, lineIndex, globalIndex: count });
        count += 1;
      });
    });
    return list;
  }, [lines]);

  const totalWords = flatWords.length;
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setActiveCount(totalWords);
      return;
    }

    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // Trigger window: begins lighting as section enters lower 82% and finishes around upper 32%
      const start = viewportHeight * 0.82;
      const end = viewportHeight * 0.32;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.min(1, Math.max(0, raw));
      const lit = Math.round(clamped * totalWords);
      setActiveCount(lit);
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    computeProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [totalWords]);

  return (
    <section
      ref={sectionRef}
      aria-label="Core philosophy"
      className="bg-[#F7F7F7] border-y border-neutral-200 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-6">
          {eyebrow}
        </p>
        <div className="max-w-[680px]">
          <h2 className="heading-2 text-[#111111]">
            {lines.map((line, lineIndex) => {
              const lineWords = flatWords.filter(
                (item) => item.lineIndex === lineIndex
              );
              return (
                <span key={line} className="block mb-2 last:mb-0">
                  {lineWords.map((item, idx) => {
                    const isActive = item.globalIndex < activeCount;
                    return (
                      <span
                        key={`${item.globalIndex}-${item.word}`}
                        className="inline-block"
                        style={{
                          opacity: isActive ? 1 : 0.28,
                          transitionProperty: "opacity",
                          transitionDuration: "500ms",
                          transitionTimingFunction:
                            "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        {item.word}
                        {idx < lineWords.length - 1 ? "\u00A0" : ""}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
