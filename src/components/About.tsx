"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/data/portfolio";
import Container from "@/components/ui/Container";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = [
    { label: "CREATIVE FOCUS", value: "Video Editing & Motion Graphics" },
    { label: "TURNAROUND", value: "Precision & Speed" },
    { label: "STANDARDS", value: "4K Video & High FPS" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block">
            ABOUT // INTRODUCTION
          </span>
        </motion.div>

        {/* Large Statement - left aligned to grid with controlled max-width */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white max-w-4xl"
        >
          {siteConfig.aboutStatement}
        </motion.h2>

        {/* Concise Paragraph with exact 700px max-width */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-base md:text-lg text-[#94a3b8] leading-[1.8] max-w-[700px] font-normal"
        >
          {siteConfig.aboutParagraph}
        </motion.p>

        {/* Key Competencies Bar Aligned to Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl"
        >
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col gap-1.5">
              <span className="text-xs font-mono tracking-widest text-[#71717a] uppercase">
                {m.label}
              </span>
              <span className="text-base md:text-lg font-semibold tracking-tight text-white">
                {m.value}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
