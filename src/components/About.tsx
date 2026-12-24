"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, professionalStats, StatItem } from "@/data/personal";
import Container from "@/components/ui/Container";

function AnimatedStat({ stat, inView }: { stat: StatItem; inView: boolean }) {
  const [display, setDisplay] = useState(stat.value);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(stat.value);
      return;
    }

    let start: number | null = null;
    const duration = 900;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * stat.value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplay(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, stat.value]);

  const formatted =
    stat.pad && display < 10
      ? String(display).padStart(stat.pad, "0")
      : String(display);

  return (
    <div className="flex flex-col gap-1">
      <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono">
        {formatted}
        <span className="text-[#6c63ff]">{stat.suffix}</span>
      </div>
      <div className="text-sm font-semibold text-[#e2e8f0] tracking-tight">
        {stat.label}
      </div>
      {stat.sublabel && (
        <div className="text-xs font-mono text-[#71717a]">{stat.sublabel}</div>
      )}
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block">
            01 / ABOUT
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white max-w-3xl mb-8">
              Technical reasoning, business context, and visual communication.
            </h2>

            <div className="space-y-5 text-base md:text-lg text-[#94a3b8] leading-[1.78] max-w-[700px] font-normal">
              {personalInfo.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Academic & Identity Metadata Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10 space-y-6"
          >
            <div>
              <span className="text-[0.68rem] font-mono tracking-[0.2em] text-[#71717a] uppercase block mb-1">
                University
              </span>
              <p className="text-sm font-semibold text-white">
                {personalInfo.university}
              </p>
              <p className="text-xs text-[#94a3b8] mt-0.5">
                {personalInfo.degree} · {personalInfo.branch}
              </p>
              <p className="text-xs font-mono text-[#6c63ff] mt-1">
                {personalInfo.academicDuration}
              </p>
            </div>

            <div className="pt-5 border-t border-white/[0.06]">
              <span className="text-[0.68rem] font-mono tracking-[0.2em] text-[#71717a] uppercase block mb-1">
                Location
              </span>
              <p className="text-sm font-medium text-[#e2e8f0]">
                {personalInfo.location}
              </p>
            </div>

            <div className="pt-5 border-t border-white/[0.06]">
              <span className="text-[0.68rem] font-mono tracking-[0.2em] text-[#71717a] uppercase block mb-2">
                Core Focus
              </span>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Software Development · Business Automation · FinTech · Video Editing &amp; Motion Design
              </p>
            </div>
          </motion.div>
        </div>

        {/* Compact Animated Professional Statistics */}
        <div
          ref={statsRef}
          className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12"
        >
          {professionalStats.map((stat) => (
            <AnimatedStat key={stat.label} stat={stat} inView={statsInView} />
          ))}
        </div>
      </Container>
    </section>
  );
}
