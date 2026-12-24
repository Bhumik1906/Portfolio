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
      className="pt-[124px] pb-16 md:pt-[152px] md:pb-24 border-b border-[#111318]/12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-end">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2.5 mb-7 text-xs font-mono text-[#0F5C4D]">
              <span className="w-2 h-2 rounded-full bg-[#0F5C4D]" />
              <span className="uppercase tracking-[0.14em]">
                Vadodara, India · B.Tech CSBS (2024–2028)
              </span>
            </div>

            <h1 className="font-serif-display text-[clamp(3.2rem,8.4vw,6.8rem)] leading-[0.94] tracking-[-0.025em] text-[#111318]">
              Bhumik Shah
              <span className="block italic text-[#0F5C4D] mt-1">
                Technology, business &amp; design.
              </span>
            </h1>

            <p className="mt-7 text-base md:text-lg text-[#4B5262] leading-relaxed max-w-[600px]">
              {personalInfo.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="h-12 px-7 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <span>Explore My Work</span>
                <span>↓</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                className="h-12 px-7 rounded-md bg-white border border-[#111318]/20 hover:border-[#111318] text-[#111318] text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <span>Download Resume</span>
                <span>↗</span>
              </a>

              <a
                href={personalInfo.videoPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-5 text-sm font-medium text-[#4B5262] hover:text-[#0F5C4D] transition-colors inline-flex items-center gap-1.5 link-underline"
              >
                <span>Video Portfolio</span>
                <span>↗</span>
              </a>
            </div>
          </motion.div>

          {/* Right Structured Dossier Card */}
          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-white border border-[#111318]/12 rounded-xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#111318] text-[#F7F5F0] flex items-center justify-between text-[0.7rem] font-mono tracking-[0.14em] uppercase">
              <span>Profile Dossier</span>
              <span className="text-[#8AD1C1]">CSBS · PDEU</span>
            </div>

            <div className="divide-y divide-[#111318]/10">
              <div className="px-6 py-4">
                <div className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#6B7280] mb-1">
                  Education
                </div>
                <div className="text-sm font-semibold text-[#111318]">
                  Pandit Deendayal Energy University
                </div>
                <div className="text-xs text-[#4B5262] mt-0.5">
                  B.Tech · Computer Science &amp; Business Systems
                </div>
              </div>

              <div className="px-6 py-4">
                <div className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#6B7280] mb-1">
                  Focus Areas
                </div>
                <div className="text-sm text-[#111318] leading-snug">
                  Software Development, RPA Automation, FinTech &amp; Motion Design
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#111318]/10">
                {professionalStats.map((stat) => (
                  <div key={stat.label} className="px-4 py-4 text-center">
                    <div className="font-serif-display text-2xl text-[#0F5C4D] leading-none">
                      {stat.pad && stat.value < 10
                        ? String(stat.value).padStart(stat.pad, "0")
                        : stat.value}
                      {stat.suffix}
                    </div>
                    <div className="text-[0.64rem] font-mono text-[#525866] mt-1.5 leading-tight">
                      {stat.label.replace(" ", "\n")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-3.5 bg-[#FBFBF9] flex items-center justify-between text-xs font-mono">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111318] hover:text-[#0F5C4D] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111318] hover:text-[#0F5C4D] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#111318] hover:text-[#0F5C4D] transition-colors"
                >
                  Email ↗
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
