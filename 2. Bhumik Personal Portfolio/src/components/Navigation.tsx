"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo, navLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastScrollY.current && y > 400 && !mobileOpen);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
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
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] py-4 md:py-5 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#050508]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <Container className="flex items-center justify-between gap-4">
          {/* Brand / Logo */}
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#6c63ff] rounded"
            data-cursor="HOME"
          >
            <span className="text-base md:text-lg font-bold tracking-[0.18em] text-white group-hover:text-[#6c63ff] transition-colors">
              {personalInfo.shortName}
            </span>
            <span className="hidden xl:inline-block text-[0.62rem] font-mono text-[#8a8a95] tracking-[0.16em] uppercase border-l border-white/15 pl-3">
              CSBS · Automation · Motion
            </span>
          </a>

          {/* Center Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  data-cursor="GO"
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-[0.7rem] tracking-[0.14em] font-medium uppercase transition-colors duration-200 ${
                    isActive ? "text-white" : "text-[#a0a0ab] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/15 -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Minimal Resume Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              data-cursor="PDF"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 hover:border-[#6c63ff]/50 text-white transition-all duration-300 group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#6c63ff]" />
              <span className="text-[0.7rem] font-mono tracking-[0.14em] uppercase text-[#e2e8f0] group-hover:text-white">
                Resume
              </span>
              <span className="text-[0.7rem] text-[#888] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-white/30 transition-colors"
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="flex flex-col gap-1.5 w-4">
                <span
                  className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                    mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                    mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </Container>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[68px] z-[999] lg:hidden bg-[#050508]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          >
            <Container className="py-6 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className={`py-3 px-2 text-sm font-mono tracking-[0.16em] uppercase border-b border-white/[0.05] transition-colors ${
                      isActive ? "text-white font-semibold" : "text-[#94a3b8] hover:text-white"
                    }`}
                  >
                    {isActive && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6c63ff] mr-2.5 align-middle" />}
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-5 flex flex-wrap items-center gap-3">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold tracking-wider uppercase"
                >
                  <span>Download Resume</span>
                  <span>↗</span>
                </a>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-xs font-mono text-[#cbd5e1]"
                >
                  GitHub ↗
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
