"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { personalInfo, professionalStats, StatItem } from "@/data/personal";
import Container from "@/components/ui/Container";
import { MotionReveal } from "@/components/effects/MotionReveal";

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
    const duration = 900;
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
    <div className="pt-5 border-t border-[#F4F1EA]/15">
      <div className="font-serif-display text-5xl text-[#E2B86B] leading-none">
        {formatted}
        {stat.suffix}
      </div>
      <div className="text-sm font-semibold text-[#F4F1EA] mt-2">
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
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });

  return (
    <section
      id="about"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <MotionReveal className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[0.72rem] font-mono tracking-[0.18em] text-[#E2B86B] font-medium uppercase">
                04 / About
              </span>
              <span className="h-[1px] w-10 bg-[#E2B86B]/40" />
            </div>
            <h2 className="font-serif-display text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.02] text-[#F4F1EA]">
              Engineering meets <span className="italic text-[#E2B86B]">business context.</span>
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[0.98rem] text-[#9BA3AF] leading-[1.8]">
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
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
