"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { siteConfig } from "@/data/portfolio";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#050505]" />,
});

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* 3D Interactive Background */}
      <HeroScene />

      {/* Content Container */}
      <div className="relative z-10 text-center px-6 max-w-[960px] mx-auto select-none flex flex-col items-center">
        {/* Soft Contrast Shield - ensures text is 100% readable over 3D orb */}
        <div className="absolute -inset-10 rounded-full bg-radial from-[#050505]/90 via-[#050505]/65 to-transparent blur-2xl pointer-events-none -z-10" />

        {/* Top Capability Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#6c63ff] animate-ping" />
          <span className="text-[0.68rem] tracking-[0.2em] font-mono text-[#cbd5e1] uppercase">
            Motion · VFX · Video Editing
          </span>
        </motion.div>

        {/* Main Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-extrabold tracking-[-0.04em] leading-[0.88] text-[#ffffff] drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]">
            {siteConfig.name}
          </h1>
        </motion.div>

        {/* High-Contrast Role Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 md:mt-8"
        >
          <h2 className="text-[clamp(1.15rem,3vw,1.9rem)] font-semibold tracking-[0.14em] text-[#f1f5f9] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] uppercase">
            VIDEO EDITOR <span className="text-[#6c63ff]">&amp;</span> MOTION DESIGNER
          </h2>
        </motion.div>

        {/* Crystal-Clear Visible Caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-[620px]"
        >
          <p className="text-[1rem] md:text-[1.18rem] font-normal text-[#e2e8f0] leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {siteConfig.heroDescription}
          </p>
        </motion.div>

        {/* Direct Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#work")}
            data-cursor="VIEW"
            className="h-12 px-8 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)]"
          >
            <span>EXPLORE WORK</span>
            <span className="text-sm">↓</span>
          </button>

          <button
            onClick={() => scrollTo("#contact")}
            data-cursor="TALK"
            className="h-12 px-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/20 hover:border-white/40 text-white font-medium text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-all backdrop-blur-md hover:scale-105 active:scale-95"
          >
            <span>GET IN TOUCH</span>
            <span className="text-sm">↗</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll to Explore Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 z-10 cursor-pointer group"
      >
        <span className="text-[0.6rem] tracking-[0.25em] text-[#94a3b8] uppercase font-mono group-hover:text-white transition-colors">
          Scroll to explore
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-[#94a3b8] text-sm group-hover:text-white"
        >
          ↓
        </motion.span>
      </motion.div>

      {/* Bottom gradient fade for smooth section connection */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
