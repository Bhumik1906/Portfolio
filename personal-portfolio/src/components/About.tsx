"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, professionalStats, StatItem } from "@/data/personal";
import Container from "@/components/ui/Container";

function AnimatedStat({ stat, inView }: { stat: StatItem; inView: boolean }) {
  const [display, setDisplay] = useState(stat.value);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let start: number | null = null;
    const duration = 800;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * stat.value));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, stat.value]);

  const formatted =
    stat.pad && display < 10
      ? String(display).padStart(stat.pad, "0")
      : String(display);

  return (
    <div className="pt-5 border-t border-[#111318]/15">
      <div className="font-serif-display text-4xl sm:text-5xl text-[#0F5C4D] leading-none">
        {formatted}
        {stat.suffix}
      </div>
      <div className="text-sm font-semibold text-[#111318] mt-2">
        {stat.label}
      </div>
      {stat.sublabel && (
        <div className="text-xs font-mono text-[#6B7280] mt-0.5">
          {stat.sublabel}
        </div>
      )}
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[0.72rem] font-mono tracking-[0.14em] text-[#0F5C4D] font-medium uppercase">
                04 / About
              </span>
              <span className="h-[1px] w-8 bg-[#0F5C4D]/30" />
            </div>
            <h2 className="font-serif-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.04] text-[#111318]">
              Engineering meets <span className="italic">business context.</span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[0.98rem] text-[#4B5262] leading-[1.75]">
              {personalInfo.aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div
              ref={statsRef}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8"
            >
              {professionalStats.map((stat) => (
                <AnimatedStat
                  key={stat.label}
                  stat={stat}
                  inView={statsInView}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
