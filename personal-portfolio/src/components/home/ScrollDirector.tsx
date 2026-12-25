"use client";

import { useEffect } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

/**
 * Single coordinated scroll-progress driver for the entire homepage.
 * - Writes CSS custom properties directly on <html> inside a batched rAF.
 * - Zero React state updates per frame, zero scroll hijacking, works both directions.
 * - Stops immediately when idle, off-tab, reduced-motion, or in lite mode.
 */
export default function ScrollDirector() {
  const { reducedMotion, effectiveQuality } = usePerformance();

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion || effectiveQuality === "lite") {
      root.style.setProperty("--hero-p", "0");
      root.style.setProperty("--work-p", "0.5");
      root.style.setProperty("--exp-p", "1");
      root.style.setProperty("--skills-p", "0.5");
      root.style.setProperty("--about-p", "0.5");
      root.style.setProperty("--contact-p", "1");
      return;
    }

    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      if (document.hidden) return;
      const vh = window.innerHeight || 1;

      const hero = document.getElementById("hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        const p = clamp01(-r.top / Math.max(1, r.height * 0.85));
        root.style.setProperty("--hero-p", p.toFixed(4));
      }

      const work = document.getElementById("work");
      if (work) {
        const r = work.getBoundingClientRect();
        const p = clamp01((vh - r.top) / Math.max(1, r.height + vh * 0.5));
        root.style.setProperty("--work-p", p.toFixed(4));
      }

      const exp = document.getElementById("experience");
      if (exp) {
        const r = exp.getBoundingClientRect();
        const p = clamp01((vh * 0.78 - r.top) / Math.max(1, r.height * 0.88));
        root.style.setProperty("--exp-p", p.toFixed(4));
      }

      const skills = document.getElementById("skills");
      if (skills) {
        const r = skills.getBoundingClientRect();
        const p = clamp01((vh - r.top) / Math.max(1, r.height + vh * 0.4));
        root.style.setProperty("--skills-p", p.toFixed(4));
      }

      const about = document.getElementById("about");
      if (about) {
        const r = about.getBoundingClientRect();
        const p = clamp01((vh - r.top) / Math.max(1, r.height + vh * 0.4));
        root.style.setProperty("--about-p", p.toFixed(4));
      }

      const contact = document.getElementById("contact");
      if (contact) {
        const r = contact.getBoundingClientRect();
        const p = clamp01((vh - r.top) / Math.max(1, vh * 0.55));
        root.style.setProperty("--contact-p", p.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, effectiveQuality]);

  return null;
}
