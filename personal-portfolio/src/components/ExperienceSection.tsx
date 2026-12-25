"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/effects/MotionReveal";

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(experiences[0].id);

  return (
    <section
      id="experience"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <MotionReveal>
          <SectionHeader
            eyebrow="02 / Experience"
            title="Career Timeline"
            description="Industry training, student leadership, independent client work, and civic service."
          />
        </MotionReveal>

        <div className="divide-y divide-[#F4F1EA]/10 border-y border-[#F4F1EA]/10">
          {experiences.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <MotionReveal key={item.id} delay={idx * 0.04}>
                <article id={item.id} className="py-7">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline group"
                  >
                    <div className="lg:col-span-3 text-xs font-mono text-[#9BA3AF]">
                      <div>{item.duration || "Ongoing"}</div>
                      <div className="mt-0.5 text-[#E2B86B] uppercase tracking-[0.12em]">
                        {item.type}
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-serif-display text-2xl sm:text-3xl text-[#F4F1EA] group-hover:text-[#E2B86B] transition-colors leading-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm text-[#9BA3AF] mt-1">
                        {item.organisation} · {item.location}
                      </p>
                    </div>

                    <div className="lg:col-span-1 text-right hidden lg:block">
                      <span
                        className={`inline-block text-xl text-[#9BA3AF] transition-transform duration-200 ${
                          isOpen ? "rotate-45 text-[#E2B86B]" : ""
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
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 lg:grid lg:grid-cols-12 lg:gap-8">
                          <div className="hidden lg:block lg:col-span-3" />
                          <div className="lg:col-span-8 space-y-4">
                            <p className="text-sm sm:text-[0.98rem] text-[#CBD5E1] leading-relaxed">
                              {item.description}
                            </p>

                            {item.contributions.length > 0 && (
                              <ul className="space-y-1.5 text-sm text-[#9BA3AF]">
                                {item.contributions.map((point, i) => (
                                  <li key={i} className="flex items-start gap-2.5">
                                    <span className="text-[#E2B86B] mt-0.5">—</span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {item.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-[#0E1015] border border-[#F4F1EA]/12 text-[#F4F1EA]/85"
                                >
                                  {tool}
                                </span>
                              ))}

                              {item.id === "exp-freelance" && (
                                <a
                                  href={personalInfo.videoPortfolioUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-mono text-[#E2B86B] hover:underline underline-offset-4 ml-2"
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
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
