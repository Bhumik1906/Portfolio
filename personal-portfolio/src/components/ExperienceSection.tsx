"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(experiences[0].id);

  return (
    <section
      id="experience"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="02 / Experience"
          title="Career Timeline"
          description="Industry training, student leadership, independent client work, and civic service."
        />

        <div className="divide-y divide-[#111318]/12 border-y border-[#111318]/12">
          {experiences.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} id={item.id} className="py-7">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline group"
                >
                  <div className="lg:col-span-3 text-xs font-mono text-[#6B7280]">
                    <div>{item.duration || "Date unconfirmed"}</div>
                    <div className="mt-0.5 text-[#0F5C4D] uppercase tracking-[0.1em]">
                      {item.type}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-serif-display text-2xl sm:text-3xl text-[#111318] group-hover:text-[#0F5C4D] transition-colors leading-tight">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#4B5262] mt-1">
                      {item.organisation} · {item.location}
                    </p>
                  </div>

                  <div className="lg:col-span-1 text-right hidden lg:block">
                    <span
                      className={`inline-block text-xl text-[#6B7280] transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#111318]" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 lg:grid lg:grid-cols-12 lg:gap-8">
                        <div className="hidden lg:block lg:col-span-3" />
                        <div className="lg:col-span-8 space-y-4">
                          <p className="text-sm sm:text-[0.98rem] text-[#374151] leading-relaxed">
                            {item.description}
                          </p>

                          {item.contributions.length > 0 && (
                            <ul className="space-y-1.5 text-sm text-[#4B5262]">
                              {item.contributions.map((point, i) => (
                                <li key={i} className="flex items-start gap-2.5">
                                  <span className="text-[#0F5C4D] mt-0.5">—</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {item.tools.map((tool) => (
                              <span
                                key={tool}
                                className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-white border border-[#111318]/12 text-[#374151]"
                              >
                                {tool}
                              </span>
                            ))}

                            {item.id === "exp-freelance" && (
                              <a
                                href={personalInfo.videoPortfolioUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4 ml-2"
                              >
                                Explore my creative work ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
