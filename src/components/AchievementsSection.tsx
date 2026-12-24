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
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <SectionHeader
          eyebrow="06 / RECOGNITION & HACKATHONS"
          title="ACHIEVEMENTS"
          description="Selected hackathons, qualifiers, and rapid prototyping events."
        />

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {achievements.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} id={item.id} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? "CLOSE" : "MORE"}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="text-xs font-mono text-[#6c63ff] mt-1 sm:mt-0 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#a5b4fc] transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#71717a] mt-0.5">
                        {item.organiser && <span>{item.organiser}</span>}
                        {item.organiser && <span>·</span>}
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                    <span className="text-[0.68rem] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#cbd5e1]">
                      {item.badge}
                    </span>
                    <span
                      className={`text-sm text-[#8a8a99] transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-white" : ""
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
                      <div className="pt-4 pl-8 sm:pl-9 max-w-2xl space-y-3">
                        <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                          {item.summary}
                        </p>
                        <p className="text-sm text-[#94a3b8] leading-relaxed">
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
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a5b4fc] hover:text-white transition-colors pt-1"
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
