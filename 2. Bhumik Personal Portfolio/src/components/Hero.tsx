"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { personalInfo } from "@/data/personal";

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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20"
    >
      {/* 3D Interactive Background */}
      <HeroScene />

      {/* Content Container */}
      <div className="relative z-10 text-center px-6 max-w-[1000px] mx-auto select-none flex flex-col items-center">
        {/* Soft Contrast Shield - ensures text is 100% readable over 3D orb */}
        <div className="absolute -inset-12 rounded-full bg-radial from-[#050505]/92 via-[#050505]/70 to-transparent blur-2xl pointer-events-none -z-10" />

        {/* Location & Discipline Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#6c63ff]" />
          <span className="text-[0.68rem] tracking-[0.2em] font-mono text-[#cbd5e1] uppercase">
            Vadodara, India · B.Tech CSBS
          </span>
        </motion.div>

        {/* Primary Heading */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-[clamp(2.8rem,9.2vw,7.8rem)] font-extrabold tracking-[-0.04em] leading-[0.9] text-[#ffffff] drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]">
            {personalInfo.displayName}
          </h1>
        </motion.div>

        {/* Identity Line */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 md:mt-7"
        >
          <h2 className="text-[clamp(0.95rem,2.4vw,1.5rem)] font-semibold tracking-[0.22em] text-[#f1f5f9] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] uppercase">
            TECHNOLOGY<span className="text-[#6c63ff] mx-2">.</span>
            BUSINESS<span className="text-[#6c63ff] mx-2">.</span>
            DESIGN<span className="text-[#6c63ff]">.</span>
          </h2>
        </motion.div>

        {/* Supporting Description */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-[660px]"
        >
          <p className="text-[0.98rem] md:text-[1.12rem] font-normal text-[#e2e8f0] leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {personalInfo.heroDescription}
          </p>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#work")}
            data-cursor="VIEW"
            className="h-12 px-8 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            <span>EXPLORE MY WORK</span>
            <span className="text-sm">↓</span>
          </button>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Bhumik-Shah-Resume.pdf"
            data-cursor="PDF"
            className="h-12 px-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/20 hover:border-white/40 text-white font-medium text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-all backdrop-blur-md hover:scale-[1.02] active:scale-95"
          >
            <span>DOWNLOAD RESUME</span>
            <span className="text-sm">↗</span>
          </a>
        </motion.div>

        {/* Direct Links Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#94a3b8]"
        >
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="hover:text-white transition-colors link-underline"
          >
            GitHub ↗
          </a>
          <span className="text-white/20">/</span>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="hover:text-white transition-colors link-underline"
          >
            LinkedIn ↗
          </a>
          <span className="text-white/20">/</span>
          <a
            href={`mailto:${personalInfo.email}`}
            data-cursor="EMAIL"
            className="hover:text-white transition-colors link-underline"
          >
            {personalInfo.email}
          </a>
        </motion.div>
      </div>

      {/* Scroll to Explore Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.25 }}
        onClick={() => scrollTo("#about")}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 cursor-pointer group"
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

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
