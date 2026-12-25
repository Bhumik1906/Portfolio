"use client";

import { motion } from "framer-motion";
import { personalInfo, professionalStats } from "@/data/personal";
import Container from "@/components/ui/Container";
import Hero3DField from "@/components/effects/Hero3DField";
import TiltCard from "@/components/effects/TiltCard";
import MagneticWrap from "@/components/effects/MagneticWrap";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-[110px] pb-16 border-b border-[#F4F1EA]/10 overflow-hidden"
    >
      {/* Interactive 3D wireframe polyhedron + perspective horizon grid */}
      <Hero3DField />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#E2B86B]/30 bg-[#E2B86B]/[0.08] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2B86B] animate-pulse" />
              <span className="text-[0.68rem] font-mono uppercase tracking-[0.18em] text-[#E2B86B]">
                {personalInfo.location} · {personalInfo.universityShort} ({personalInfo.academicDuration})
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-display text-[clamp(3.6rem,9.5vw,7.6rem)] leading-[0.9] tracking-[-0.03em] text-[#F4F1EA]"
            >
              {personalInfo.fullName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-serif-display italic text-[clamp(1.65rem,3.6vw,2.75rem)] leading-[1.1] text-[#E2B86B] max-w-2xl"
            >
              {personalInfo.heroHeadlineLine1} {personalInfo.heroHeadlineLine2}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[0.98rem] md:text-[1.08rem] text-[#9BA3AF] leading-relaxed max-w-[590px]"
            >
              {personalInfo.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollTo("#work")}
                  className="h-12 px-7 rounded-full bg-[#E2B86B] hover:bg-[#F4F1EA] text-[#07080A] text-sm font-semibold transition-colors inline-flex items-center gap-2 shadow-[0_0_32px_rgba(226,184,107,0.28)]"
                >
                  <span>Explore Work</span>
                  <span>↓</span>
                </button>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  className="h-12 px-7 rounded-full bg-[#F4F1EA]/[0.05] hover:bg-[#F4F1EA]/[0.1] border border-[#F4F1EA]/20 hover:border-[#E2B86B]/50 text-[#F4F1EA] text-sm font-medium transition-colors inline-flex items-center gap-2 backdrop-blur-md"
                >
                  <span>Download Resume</span>
                  <span>↗</span>
                </a>
              </MagneticWrap>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-7 flex flex-wrap items-center gap-5 text-xs font-mono text-[#9BA3AF]"
            >
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E2B86B] link-underline"
              >
                GitHub ↗
              </a>
              <span className="text-[#F4F1EA]/20">/</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E2B86B] link-underline"
              >
                LinkedIn ↗
              </a>
              <span className="text-[#F4F1EA]/20">/</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[#E2B86B] link-underline"
              >
                {personalInfo.email}
              </a>
            </motion.div>
          </div>

          {/* Right 3D Tilt Profile Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <TiltCard
              intensity={6}
              className="rounded-2xl bg-[#0E1015]/85 backdrop-blur-xl border border-[#F4F1EA]/12 overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
            >
              <div className="px-5 py-3.5 bg-[#E2B86B]/[0.1] border-b border-[#E2B86B]/20 flex items-center justify-between text-[0.66rem] font-mono tracking-[0.16em] uppercase">
                <span className="text-[#E2B86B]">Dossier</span>
                <span className="text-[#F4F1EA]/80">B.Tech CSBS</span>
              </div>

              <div className="divide-y divide-[#F4F1EA]/10">
                <div className="px-5 py-4">
                  <div className="text-[0.62rem] font-mono uppercase tracking-[0.16em] text-[#6B7280] mb-1">
                    University
                  </div>
                  <div className="text-sm font-semibold text-[#F4F1EA]">
                    {personalInfo.university}
                  </div>
                  <div className="text-xs text-[#9BA3AF] mt-0.5">
                    {personalInfo.branch} · {personalInfo.academicDuration}
                  </div>
                </div>

                <div className="px-5 py-4">
                  <div className="text-[0.62rem] font-mono uppercase tracking-[0.16em] text-[#6B7280] mb-1">
                    Focus Areas
                  </div>
                  <div className="text-xs sm:text-sm text-[#F4F1EA]/90 leading-snug">
                    Software Development · FinTech · Business Automation · Product Building
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-[#F4F1EA]/10">
                  {professionalStats.map((stat) => (
                    <div key={stat.label} className="px-3 py-4 text-center">
                      <div className="font-serif-display text-3xl text-[#E2B86B] leading-none">
                        {stat.pad && stat.value < 10
                          ? String(stat.value).padStart(stat.pad, "0")
                          : stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-[0.58rem] font-mono text-[#9BA3AF] mt-1.5 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#07080A] to-transparent pointer-events-none" />
    </section>
  );
}
