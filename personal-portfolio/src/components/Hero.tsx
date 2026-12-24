"use client";

import { motion } from "framer-motion";
import { personalInfo, professionalStats } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="pt-[108px] pb-12 md:pt-[124px] md:pb-16 border-b border-[#111318]/12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono text-[#0F5C4D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F5C4D]" />
              <span className="uppercase tracking-[0.14em]">
                {personalInfo.location} · {personalInfo.universityShort} ({personalInfo.academicDuration})
              </span>
            </div>

            <h1 className="font-serif-display text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.94] tracking-[-0.025em] text-[#111318]">
              {personalInfo.fullName}
            </h1>

            <p className="mt-4 font-serif-display text-[clamp(1.65rem,3.4vw,2.6rem)] leading-[1.12] text-[#0F5C4D] italic max-w-2xl">
              {personalInfo.heroHeadlineLine1} {personalInfo.heroHeadlineLine2}
            </p>

            <p className="mt-5 text-[0.98rem] md:text-[1.06rem] text-[#4B5262] leading-relaxed max-w-[580px]">
              {personalInfo.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="h-11 px-6 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Work</span>
                <span>↓</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                className="h-11 px-6 rounded-md bg-white border border-[#111318]/20 hover:border-[#111318] text-[#111318] text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <span>Download Resume</span>
                <span>↗</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-mono text-[#525866]">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111318] link-underline"
              >
                GitHub ↗
              </a>
              <span className="text-[#111318]/20">/</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111318] link-underline"
              >
                LinkedIn ↗
              </a>
              <span className="text-[#111318]/20">/</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[#111318] link-underline"
              >
                {personalInfo.email}
              </a>
            </div>
          </motion.div>

          {/* Right Compact Profile Dossier */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-white border border-[#111318]/12 rounded-xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#111318] text-[#F7F5F0] flex items-center justify-between text-[0.66rem] font-mono tracking-[0.14em] uppercase">
              <span>Profile</span>
              <span className="text-[#8AD1C1]">B.Tech CSBS</span>
            </div>

            <div className="divide-y divide-[#111318]/10">
              <div className="px-5 py-3.5">
                <div className="text-[0.64rem] font-mono uppercase tracking-[0.14em] text-[#6B7280] mb-0.5">
                  University
                </div>
                <div className="text-sm font-semibold text-[#111318]">
                  {personalInfo.university}
                </div>
                <div className="text-xs text-[#4B5262] mt-0.5">
                  {personalInfo.branch} · {personalInfo.academicDuration}
                </div>
              </div>

              <div className="px-5 py-3.5">
                <div className="text-[0.64rem] font-mono uppercase tracking-[0.14em] text-[#6B7280] mb-0.5">
                  Interests
                </div>
                <div className="text-xs sm:text-sm text-[#111318] leading-snug">
                  Software Development · FinTech · Business Automation · Product Building
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#111318]/10">
                {professionalStats.map((stat) => (
                  <div key={stat.label} className="px-3 py-3.5 text-center">
                    <div className="font-serif-display text-2xl text-[#0F5C4D] leading-none">
                      {stat.pad && stat.value < 10
                        ? String(stat.value).padStart(stat.pad, "0")
                        : stat.value}
                      {stat.suffix}
                    </div>
                    <div className="text-[0.6rem] font-mono text-[#525866] mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
