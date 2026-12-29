"use client";

import { useEffect, useRef, useState } from "react";

interface TextRevealProps {
  id?: string;
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
}

/**
 * SmartDuke Text Reveal — staggered line rise using transform + opacity only.
 */
export function TextReveal({
  id,
  lines,
  className = "",
  lineClassName = "",
  as = "h1",
}: TextRevealProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as;

  return (
    <Tag id={id} ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden">
          <span
            className={`block ${lineClassName}`}
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, 32px, 0)",
              transitionProperty: "transform, opacity",
              transitionDuration: "700ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${index * 90}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
