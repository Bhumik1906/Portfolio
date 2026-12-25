"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { personalInfo, navLinks } from "@/data/personal";
import BSLogo from "@/components/brand/BSLogo";
import Container from "@/components/ui/Container";
import CommandPalette from "@/components/CommandPalette";
import { useTheme } from "@/components/effects/ThemeContext";

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["work", "experience", "about", "contact"];
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveHash(`/#${id}`);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      const target = document.getElementById(href.slice(2));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 no-print ${
          scrolled || mobileOpen
            ? "bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--line)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <Container className="h-[68px] max-w-[1280px] flex items-center justify-between gap-4">
          {/* Custom BS Monogram */}
          <Link
            href="/"
            aria-label="Bhumik Shah — Home"
            data-cursor="HOME"
            className="inline-flex items-center gap-2.5 shrink-0 group"
          >
            <BSLogo size={30} />
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              {personalInfo.fullName}
            </span>
          </Link>

          {/* Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-full bg-[var(--surface)]/75 border border-[var(--line)] backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive =
                (link.href === "/playground" && pathname === "/playground") ||
                (pathname === "/" && activeHash === link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  data-cursor="GO"
                  className={`px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              data-cursor="CMD"
              className="h-9 px-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors inline-flex items-center gap-1.5 text-xs font-mono-tech"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span className="hidden xl:inline text-[0.65rem]">⌘K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              data-cursor="THEME"
              className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors inline-flex items-center justify-center"
            >
              {theme === "dark" ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <Link
              href="/recruiter"
              data-cursor="FAST"
              className="hidden sm:inline-flex items-center h-9 px-3 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              Recruiter
            </Link>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              data-cursor="PDF"
              className="hidden sm:inline-flex items-center gap-1 h-9 px-3.5 rounded-full bg-[var(--ink)] hover:bg-[var(--accent)] text-[var(--bg)] hover:text-[var(--accent-ink)] text-xs font-semibold transition-colors"
            >
              <span>Résumé</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--ink)]"
            >
              <div className="flex flex-col gap-1.5 w-4">
                <span className={`block h-[1.5px] bg-[var(--ink)] transition-transform ${mobileOpen ? "translate-y-[3.75px] rotate-45" : ""}`} />
                <span className={`block h-[1.5px] bg-[var(--ink)] transition-transform ${mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </Container>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-[68px] z-[99] lg:hidden bg-[var(--surface)] border-b border-[var(--line)] shadow-xl">
          <Container className="py-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="min-h-[44px] flex items-center text-sm font-medium text-[var(--ink)] border-b border-[var(--line)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 flex flex-wrap gap-2.5">
              <Link
                href="/recruiter"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-full border border-[var(--line-strong)] text-xs font-mono-tech text-[var(--ink)]"
              >
                Recruiter Mode
              </Link>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold"
              >
                Résumé ↗
              </a>
            </div>
          </Container>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
