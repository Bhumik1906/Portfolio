"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navLinks } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import TransitionLink from "@/components/transitions/TransitionLink";
import CommandPalette from "@/components/CommandPalette";
import { useTheme } from "@/components/effects/ThemeContext";
import {
  QualityPreference,
  usePerformance,
} from "@/components/performance/PerformanceContext";

const QUALITY_OPTIONS: Array<{ value: QualityPreference; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "high", label: "High" },
  { value: "balanced", label: "Bal." },
  { value: "lite", label: "Lite" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const {
    preference,
    setPreference,
    cursorEnabled,
    setCursorEnabled,
    sketchMode,
    setSketchMode,
  } = usePerformance();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [menuOpen]);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      document.getElementById(href.slice(2))?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] no-print transition-colors duration-200 ${
          scrolled
            ? "bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--line)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-[64px] gutter flex items-center justify-between gap-4">
          {/* Home mark — violet printer's flower silhouette */}
          <TransitionLink
            href="/"
            data-cursor="Home"
            aria-label="Bhumik Shah — Home"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 group shrink-0"
          >
            <PrintersFlower
              size={24}
              color="var(--violet)"
              secondaryColor="var(--violet-text)"
              centerColor="var(--ink)"
              className="transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="sr-only">{personalInfo.fullName}</span>
          </TransitionLink>

          {/* Economical visible navigation: Work, About, Contact, Résumé + Menu */}
          <div className="flex items-center gap-5 sm:gap-7 shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleHashClick(e, link.href)}
                  className={`min-h-[44px] inline-flex items-center text-[0.82rem] quiet-link transition-colors ${
                    scrolled
                      ? "text-[var(--ink)] hover:text-[var(--violet-text)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                data-cursor="Open"
                className="min-h-[44px] inline-flex items-center gap-1 text-[0.82rem] text-[var(--ink)] hover:text-[var(--violet-text)] quiet-link transition-colors"
              >
                <span>Résumé</span>
                <span aria-hidden="true" className="text-xs">↗</span>
              </a>
            </nav>

            {/* Menu popover for secondary routes, adaptive quality & sketchbook tools */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="site-utility-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={`min-h-[44px] px-2 inline-flex items-center gap-2 text-[0.8rem] font-mono-tech transition-colors cursor-pointer ${
                  scrolled
                    ? "text-[var(--ink)] hover:text-[var(--violet-text)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </button>

              {menuOpen && (
                <div
                  id="site-utility-menu"
                  role="region"
                  aria-label="Site navigation and settings"
                  className="absolute right-0 top-[52px] w-[276px] bg-[var(--surface)] border border-[var(--line-strong)] shadow-2xl p-4 space-y-4 z-[120]"
                >
                  {/* Primary links on mobile */}
                  <div className="md:hidden pb-3 border-b border-[var(--line)] flex flex-col">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleHashClick(e, link.href)}
                        className="min-h-[42px] flex items-center text-sm text-[var(--ink)]"
                      >
                        {link.label}
                      </a>
                    ))}
                    <a
                      href={personalInfo.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download="Bhumik-Shah-Resume.pdf"
                      className="min-h-[42px] flex items-center text-sm text-[var(--violet-text)]"
                    >
                      Résumé ↗
                    </a>
                  </div>

                  {/* Secondary destinations */}
                  <div className="flex flex-col text-sm">
                    <Link
                      href="/#experience"
                      onClick={(e) => handleHashClick(e, "/#experience")}
                      className="min-h-[38px] flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      Experience
                    </Link>
                    <Link
                      href="/#skills"
                      onClick={(e) => handleHashClick(e, "/#skills")}
                      className="min-h-[38px] flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      Skills notebook
                    </Link>
                    <TransitionLink
                      href="/playground"
                      onClick={() => setMenuOpen(false)}
                      className="min-h-[38px] flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      Playground
                    </TransitionLink>
                    <TransitionLink
                      href="/recruiter"
                      onClick={() => setMenuOpen(false)}
                      className="min-h-[38px] flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      Recruiter view
                    </TransitionLink>
                    <a
                      href={personalInfo.editingDeskUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    >
                      Editing desk ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setPaletteOpen(true);
                      }}
                      className="min-h-[38px] flex items-center justify-between text-[var(--ink-secondary)] hover:text-[var(--ink)] text-left cursor-pointer"
                    >
                      <span>Search &amp; jump</span>
                      <span className="font-mono-tech text-[0.65rem] text-[var(--ink-muted)]">
                        Ctrl K
                      </span>
                    </button>
                  </div>

                  {/* Sketchbook tools & visual quality settings */}
                  <div className="pt-3 border-t border-[var(--line)] space-y-3 text-xs font-mono-tech">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--ink-muted)]">Theme</span>
                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="px-2.5 py-1 border border-[var(--line-strong)] hover:border-[var(--violet)] text-[var(--ink)] cursor-pointer"
                      >
                        {theme === "dark" ? "Light" : "Dark"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[var(--ink-muted)]">Ink trail</span>
                      <button
                        type="button"
                        onClick={() => setCursorEnabled(!cursorEnabled)}
                        className="px-2.5 py-1 border border-[var(--line-strong)] hover:border-[var(--violet)] text-[var(--ink)] cursor-pointer"
                      >
                        {cursorEnabled ? "On" : "Off"}
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[var(--ink-muted)] block">
                        Quality
                      </span>
                      <div className="grid grid-cols-4 gap-1">
                        {QUALITY_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setPreference(opt.value)}
                            className={`py-1.5 border text-[0.66rem] transition-colors cursor-pointer ${
                              preference === opt.value
                                ? "border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--violet-text)]"
                                : "border-[var(--line)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {pathname === "/" && (
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          setSketchMode(!sketchMode);
                        }}
                        className="w-full py-2 border border-[var(--violet)]/60 bg-[var(--violet-soft)] text-[var(--violet-text)] hover:bg-[var(--violet)] hover:text-[#F6F5F0] transition-colors cursor-pointer"
                      >
                        {sketchMode ? "Exit sketch mode" : "Sketch with violet ink"}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
