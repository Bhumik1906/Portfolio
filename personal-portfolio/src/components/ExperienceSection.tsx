"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const trackColors: Record<string, string> = {
  tech: "#0F5C4D",
  leadership: "#1D4ED8",
  creative: "#B45309",
  service: "#6B7280",
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="03 / Experience"
          title="Experience & Roles"
          description="Practical exposure across robotic process automation, university leadership, independent freelancing, and community service."
        />

        <div className="divide-y divide-[#111318]/12 border-y border-[#111318]/12">
          {experiences.map((item, idx) => (
            <motion.article
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
            >
              {/* Left meta */}
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: trackColors[item.track] || "#0F5C4D",
                    }}
                  />
                  <span className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#525866]">
                    {item.type}
                  </span>
                  {item.status && (
                    <span className="text-[0.62rem] font-mono px-2 py-0.5 rounded bg-[#E8F2EF] text-[#0F5C4D] font-medium">
                      {item.status}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display text-2xl sm:text-[1.9rem] leading-tight text-[#111318]">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-[#374151] mt-1">
                  {item.organisation}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#6B7280]">
                  {item.duration && <span>{item.duration}</span>}
                  {item.duration && <span>·</span>}
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Right body */}
              <div className="lg:col-span-8">
                <p className="text-sm sm:text-[0.98rem] text-[#4B5262] leading-relaxed mb-4 max-w-2xl">
                  {item.description}
                </p>

                {item.contributions.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-[#374151] mb-5">
                    {item.contributions.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#0F5C4D] mt-0.5 text-xs">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-white border border-[#111318]/12 text-[#374151]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
