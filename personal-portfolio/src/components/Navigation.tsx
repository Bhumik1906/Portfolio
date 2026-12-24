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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-200 ${
          scrolled || mobileOpen
            ? "bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#111318]/12"
            : "bg-[#F7F5F0] border-b border-transparent"
        }`}
      >
        <Container className="h-[68px] flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center gap-2.5 shrink-0"
          >
            <span className="w-7 h-7 rounded bg-[#111318] text-[#F7F5F0] font-serif-display text-lg flex items-center justify-center leading-none">
              B
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#111318]">
              {personalInfo.fullName}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-1 text-[0.82rem] font-medium transition-colors ${
                    isActive
                      ? "text-[#111318]"
                      : "text-[#525866] hover:text-[#111318]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="editorial-nav-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F5C4D]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command menu"
              className="hidden sm:inline-flex items-center gap-2 h-8 px-2.5 rounded-md border border-[#111318]/15 bg-white text-[0.7rem] font-mono text-[#525866] hover:text-[#111318] hover:border-[#111318]/35 transition-colors"
            >
              <span>Search</span>
              <span className="px-1 py-0.2 rounded bg-[#F3F1EC] text-[0.62rem]">
                Ctrl K
              </span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-xs font-medium transition-colors"
            >
              <span>Resume</span>
              <span>↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#111318]/15 text-[#111318]"
            >
              <div className="flex flex-col gap-1.5 w-4">
                <span
                  className={`block h-[1.5px] bg-[#111318] transition-transform ${
                    mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-[#111318] transition-transform ${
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-[99] lg:hidden bg-[#F7F5F0] border-b border-[#111318]/12 shadow-lg"
          >
            <Container className="py-5 flex flex-col">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className={`py-3 text-sm font-medium border-b border-[#111318]/8 ${
                      isActive ? "text-[#0F5C4D]" : "text-[#111318]"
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
                  className="px-4 py-2 rounded-md border border-[#111318]/20 bg-white text-[#111318] text-xs font-mono"
                >
                  Quick Jump
                </button>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  className="px-4 py-2 rounded-md bg-[#111318] text-white text-xs font-medium"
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
