"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig, navLinks } from "@/data/portfolio";
import Container from "@/components/ui/Container";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastScrollY.current && y > 350);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-[1000] py-5 transition-all duration-400 ${
        scrolled
          ? "bg-[#050508]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between gap-6">
        {/* Brand / Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 shrink-0 group"
          data-cursor="HOME"
        >
          <span className="text-lg md:text-xl font-bold tracking-[0.2em] text-white group-hover:text-[#6c63ff] transition-colors">
            {siteConfig.name}
          </span>
          <span className="hidden sm:inline-block text-[0.65rem] font-mono text-[#8a8a95] tracking-[0.18em] uppercase border-l border-white/15 pl-3">
            Creative Editor
          </span>
        </a>

        {/* Center Pill Navigation */}
        <nav className="hidden md:flex items-center gap-8 px-7 py-2.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-xs tracking-[0.2em] font-medium text-[#a0a0ab] hover:text-white transition-colors duration-200 uppercase link-underline"
              data-cursor="GO"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Instagram Profile */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="https://instagram.com/bhumik1906"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="IG"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 text-white transition-all duration-300 group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#e1306c]" />
            <span className="text-xs font-mono font-medium text-[#e2e8f0] group-hover:text-white">
              @bhumik1906
            </span>
            <span className="text-xs text-[#888] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>

          {/* Mobile Jump Links */}
          <div className="flex md:hidden items-center gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="text-[0.7rem] font-mono text-[#888] hover:text-white uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </motion.header>
  );
}
