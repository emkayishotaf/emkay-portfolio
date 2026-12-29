"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { SITE_CONFIG } from "@/data/projects";

const NAV_LINKS = [
  { id: "work", label: "Live work", href: "#work" },
  { id: "benefits", label: "Capabilities", href: "#benefits" },
  { id: "process", label: "Process", href: "#process" },
  { id: "faq", label: "FAQ", href: "#faq" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/**
 * B7 Floating Island Navigation + SmartDuke Island Nav & Icon Morph
 * - Floats off the top edge, centered, translucent surface over backdrop blur
 * - Animated morphing menu icon (two lines transforming cleanly on the base curve)
 * - Full height mobile menu drawer with 60ms staggered link entrance (capped at 400ms)
 * - Active section indicator via IntersectionObserver
 */
export function IslandNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("work");

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#111111] focus:px-3 focus:py-2 focus:text-white button-sm"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center justify-between gap-4 sm:gap-6 rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200 p-2 pl-4 shadow-sm max-w-full"
        >
          <Link
            href="/"
            className="flex items-center gap-2 text-[#111111] rounded-lg transition-opacity duration-300 ease-weighted hover:opacity-75 active:scale-[0.98]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] text-white caption-3 font-mono">
              E
            </span>
            <span className="title-4 text-[#111111] whitespace-nowrap">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex items-center rounded-lg px-3 py-2 title-4 transition-colors duration-300 ease-weighted active:scale-[0.98] ${
                      isActive
                        ? "bg-[#F2F2F2] text-[#111111]"
                        : "text-neutral-600 hover:bg-[#F7F7F7] hover:text-[#111111]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#work"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#111111] px-3 py-2 text-white button-sm transition-colors duration-300 ease-weighted hover:bg-[#272727] active:scale-[0.98]"
            >
              <span>View apps</span>
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#111111] transition-colors duration-300 ease-weighted hover:bg-[#F7F7F7] active:scale-[0.98]"
            >
              <span className="relative h-4 w-4">
                <span
                  className="absolute left-0 top-1/2 block h-0.5 w-4 rounded-full bg-[#111111]"
                  style={{
                    transform: menuOpen
                      ? "translateY(-50%) rotate(45deg)"
                      : "translateY(calc(-50% - 4px)) rotate(0deg)",
                    transition:
                      "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
                <span
                  className="absolute left-0 top-1/2 block h-0.5 w-4 rounded-full bg-[#111111]"
                  style={{
                    transform: menuOpen
                      ? "translateY(-50%) rotate(-45deg)"
                      : "translateY(calc(-50% + 4px)) rotate(0deg)",
                    transition:
                      "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full height mobile menu panel per B7 */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden bg-white/95 backdrop-blur-xl transition-opacity duration-500 ease-weighted ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-12">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link, index) => {
              const delayMs = Math.min(index * 60, 400);
              const isActive = activeSection === link.id;
              return (
                <li
                  key={link.id}
                  style={{
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(0, 24px, 0)",
                    transitionProperty: "transform, opacity",
                    transitionDuration: "500ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: menuOpen ? `${delayMs}ms` : "0ms",
                  }}
                >
                  <a
                    href={link.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className={`inline-flex items-center justify-between w-full rounded-xl px-4 py-3 heading-4 transition-colors duration-300 ease-weighted ${
                      isActive
                        ? "bg-[#F2F2F2] text-[#111111]"
                        : "text-neutral-700 hover:bg-[#F7F7F7] hover:text-[#111111]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={20} weight="regular" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="rounded-2xl border border-neutral-200 bg-[#F7F7F7] p-4">
            <p className="caption-4 text-neutral-500 mb-1">Portfolio hub</p>
            <p className="title-3 text-[#111111] font-mono">
              {SITE_CONFIG.domain}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
