"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AchievementsSection({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (slug: string) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(achievements[0].id);

  return (
    <section
      id="achievements"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="06 / Recognition & Hackathons"
          title="Achievements"
          description="Selected hackathons, qualifiers, and rapid prototyping events."
        />

        <div className="bg-white border border-[#111318]/12 rounded-xl divide-y divide-[#111318]/10 overflow-hidden">
          {achievements.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} id={item.id} className="px-6 sm:px-8 py-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="text-xs font-mono text-[#0F5C4D] mt-1 sm:mt-0 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif-display text-2xl text-[#111318] group-hover:text-[#0F5C4D] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6B7280] mt-1">
                        {item.organiser && <span>{item.organiser}</span>}
                        {item.organiser && <span>·</span>}
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                    <span className="text-[0.68rem] font-mono px-2.5 py-1 rounded bg-[#E8F2EF] text-[#0F5C4D] font-medium">
                      {item.badge}
                    </span>
                    <span
                      className={`text-lg text-[#6B7280] transition-transform duration-200 ${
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
                      <div className="pt-4 pl-8 sm:pl-9 max-w-2xl space-y-2.5">
                        <p className="text-sm sm:text-base text-[#111318] leading-relaxed">
                          {item.summary}
                        </p>
                        <p className="text-sm text-[#4B5262] leading-relaxed">
                          {item.details}
                        </p>
                        {item.linkedProjectSlug && onOpenCaseStudy && (
                          <button
                            type="button"
                            onClick={() => {
                              const el = document.getElementById("work");
                              el?.scrollIntoView({ behavior: "smooth" });
                              onOpenCaseStudy(item.linkedProjectSlug!);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4 pt-1 font-medium"
                          >
                            <span>{item.linkedLabel || "View Project"}</span>
                            <span>→</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
