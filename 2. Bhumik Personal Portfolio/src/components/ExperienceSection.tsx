"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <SectionHeader
          eyebrow="03 / EXPERIENCE"
          title="EXPERIENCE & ROLES"
          description="Practical exposure across robotic process automation, university leadership, independent freelancing, and community service."
        />

        <div className="relative border-l border-white/10 ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-12">
          {experiences.map((item, idx) => (
            <motion.article
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Timeline dot */}
              <span
                className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-2.5 h-2.5 rounded-full border border-[#050505] transition-colors ${
                  item.track === "tech"
                    ? "bg-[#6c63ff]"
                    : item.track === "leadership"
                    ? "bg-[#38bdf8]"
                    : item.track === "creative"
                    ? "bg-[#10b981]"
                    : "bg-[#94a3b8]"
                }`}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 pb-10 border-b border-white/[0.06]">
                {/* Left Meta Column */}
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[0.68rem] font-mono uppercase tracking-[0.18em] text-[#818cf8]">
                      {item.type}
                    </span>
                    {item.status && (
                      <span className="text-[0.62rem] font-mono px-2 py-0.5 rounded-full bg-[#10b981]/10 text-[#6ee7b7] border border-[#10b981]/25">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#cbd5e1] mt-0.5">
                    {item.organisation}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#71717a]">
                    {item.duration && <span>{item.duration}</span>}
                    {item.duration && <span>·</span>}
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Right Description Column */}
                <div className="lg:col-span-8">
                  <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed mb-4 max-w-2xl">
                    {item.description}
                  </p>

                  {item.contributions.length > 0 && (
                    <ul className="space-y-1.5 text-sm text-[#cbd5e1] mb-5">
                      {item.contributions.map((point, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[#6c63ff] mt-0.5 text-xs">▸</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.tools.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-[#a1a1aa] font-mono"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
