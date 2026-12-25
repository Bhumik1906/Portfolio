"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo, navLinks } from "@/data/personal";
import Container from "@/components/ui/Container";
import CommandPalette from "@/components/CommandPalette";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#07080A]/85 backdrop-blur-xl border-b border-[#F4F1EA]/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <Container className="h-[72px] flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center gap-3 shrink-0 group"
          >
            <span className="w-8 h-8 rounded bg-[#E2B86B] text-[#07080A] font-serif-display text-xl flex items-center justify-center leading-none transition-transform group-hover:scale-105">
              B
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#F4F1EA] group-hover:text-[#E2B86B] transition-colors">
              {personalInfo.fullName}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#F4F1EA]/[0.04] border border-[#F4F1EA]/10 backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-4 py-1.5 rounded-full text-[0.78rem] font-medium transition-colors ${
                    isActive
                      ? "text-[#07080A]"
                      : "text-[#9BA3AF] hover:text-[#F4F1EA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cinema-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#E2B86B] -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command menu"
              className="hidden sm:inline-flex items-center gap-2 h-8 px-3 rounded-full border border-[#F4F1EA]/15 bg-[#F4F1EA]/[0.04] text-[0.7rem] font-mono text-[#9BA3AF] hover:text-[#F4F1EA] hover:border-[#E2B86B]/50 transition-colors"
            >
              <span>Search</span>
              <span className="px-1.5 py-0.5 rounded bg-[#F4F1EA]/10 text-[0.6rem] text-[#E2B86B]">
                Ctrl K
              </span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-4 rounded-full bg-[#F4F1EA] hover:bg-[#E2B86B] text-[#07080A] text-xs font-semibold transition-colors"
            >
              <span>Resume</span>
              <span>↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#F4F1EA]/20 text-[#F4F1EA]"
            >
              <div className="flex flex-col gap-1.5 w-4">
                <span
                  className={`block h-[1.5px] bg-[#F4F1EA] transition-transform ${
                    mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-[#F4F1EA] transition-transform ${
                    mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-[99] lg:hidden bg-[#0E1015]/95 backdrop-blur-xl border-b border-[#F4F1EA]/12 shadow-2xl"
          >
            <Container className="py-5 flex flex-col">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className={`py-3 text-sm font-medium border-b border-[#F4F1EA]/8 ${
                      isActive ? "text-[#E2B86B]" : "text-[#F4F1EA]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="px-4 py-2 rounded-full border border-[#F4F1EA]/20 text-[#F4F1EA] text-xs font-mono"
                >
                  Quick Jump
                </button>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  className="px-4 py-2 rounded-full bg-[#E2B86B] text-[#07080A] text-xs font-semibold"
                >
                  Resume ↗
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
