"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { MouseEvent, useRef, useState } from "react";

interface MagneticArrowButtonProps {
  href: string;
  label: string;
  external?: boolean;
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * SmartDuke Magnetic Button + Arrow Slide Through
 * Main buttons strictly obey B2 padding: 8px vertical (py-2), 12px horizontal (px-3).
 */
export function MagneticArrowButton({
  href,
  label,
  external = false,
  variant = "primary",
  className = "",
}: MagneticArrowButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: dx * 4, y: dy * 4 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#111111] text-white border border-[#111111] hover:bg-[#272727]"
      : "bg-white text-[#111111] border border-neutral-300 hover:border-[#111111] hover:bg-[#F7F7F7]";

  const Icon = external ? ArrowUpRight : ArrowRight;

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg py-2 px-3 button-md active:scale-[0.98] transition-colors duration-300 ease-weighted ${baseStyles} ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transitionProperty: "transform, background-color, border-color, color",
        transitionDuration: "300ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <span>{label}</span>
      <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
        <Icon
          size={16}
          weight="bold"
          aria-hidden="true"
          className="transition-transform duration-300 ease-weighted"
          style={{
            transform: hovered
              ? external
                ? "translate3d(2px, -2px, 0)"
                : "translate3d(3px, 0, 0)"
              : "translate3d(0, 0, 0)",
          }}
        />
      </span>
    </a>
  );
}
