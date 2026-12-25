"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories, SkillTier } from "@/data/skills";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/effects/MotionReveal";

const darkTierMeta: Record<
  SkillTier,
  { label: string; dot: string; text: string; bg: string; border: string }
> = {
  professional: {
    label: "Professional Experience",
    dot: "#E2B86B",
    text: "#E2B86B",
    bg: "rgba(226, 184, 107, 0.14)",
    border: "rgba(226, 184, 107, 0.35)",
  },
  project: {
    label: "Project Experience",
    dot: "#60A5FA",
    text: "#93C5FD",
    bg: "rgba(96, 165, 250, 0.12)",
    border: "rgba(96, 165, 250, 0.3)",
  },
  academic: {
    label: "Academic Knowledge",
    dot: "#34D399",
    text: "#6EE7B7",
    bg: "rgba(52, 211, 153, 0.12)",
    border: "rgba(52, 211, 153, 0.28)",
  },
  learning: {
    label: "Currently Learning",
    dot: "#9BA3AF",
    text: "#CBD5E1",
    bg: "rgba(244, 241, 234, 0.05)",
    border: "rgba(244, 241, 234, 0.14)",
  },
};

export default function SkillsExplorer() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [tierFilter, setTierFilter] = useState<"all" | SkillTier>("all");

  const activeCategory =
    skillCategories.find((c) => c.id === activeId) || skillCategories[0];

  const displayedSkills =
    tierFilter === "all"
      ? activeCategory.skills
      : activeCategory.skills.filter((s) => s.tier === tierFilter);

  return (
    <section
      id="skills"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <MotionReveal>
          <SectionHeader
            eyebrow="03 / Skills"
            title="Where I have used them."
            description="Grouped by domain and honest tier — linking directly to the projects, internships, and coursework where each skill was applied."
          />
        </MotionReveal>

        <div className="flex flex-wrap items-center gap-2 mb-8 pb-5 border-b border-[#F4F1EA]/10">
          <button
            type="button"
            onClick={() => setTierFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              tierFilter === "all"
                ? "bg-[#E2B86B] text-[#07080A] border-[#E2B86B] font-semibold"
                : "bg-[#0E1015] text-[#9BA3AF] border-[#F4F1EA]/15 hover:text-[#F4F1EA]"
            }`}
          >
            All Tiers
          </button>

          {(["professional", "project", "academic", "learning"] as SkillTier[]).map(
            (tier) => {
              const meta = darkTierMeta[tier];
              const active = tierFilter === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(active ? "all" : tier)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors"
                  style={{
                    borderColor: active ? meta.dot : meta.border,
                    backgroundColor: active ? meta.bg : "#0E1015",
                    color: meta.text,
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: meta.dot }}
                  />
                  <span>{meta.label}</span>
                </button>
              );
            }
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
          >
            {skillCategories.map((cat) => {
              const active = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(cat.id)}
                  className={`text-left px-4 py-3 rounded-xl transition-all shrink-0 lg:shrink flex items-center justify-between gap-3 border ${
                    active
                      ? "bg-[#E2B86B] text-[#07080A] border-[#E2B86B] font-semibold"
                      : cat.secondary
                      ? "text-[#6B7280] border-transparent hover:bg-[#0E1015]"
                      : "text-[#CBD5E1] border-transparent hover:bg-[#0E1015] hover:border-[#F4F1EA]/12"
                  }`}
                >
                  <span className="text-xs sm:text-sm whitespace-nowrap">
                    {cat.shortTitle}
                  </span>
                  <span
                    className={`text-[0.65rem] font-mono hidden lg:inline ${
                      active ? "text-[#07080A]/70" : "text-[#6B7280]"
                    }`}
                  >
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-[#0E1015] border border-[#F4F1EA]/12 rounded-2xl p-6 sm:p-8 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${tierFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-5 pb-4 border-b border-[#F4F1EA]/10">
                  <h3 className="font-serif-display text-3xl text-[#F4F1EA]">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm text-[#9BA3AF] mt-1">
                    {activeCategory.description}
                  </p>
                </div>

                {displayedSkills.length === 0 ? (
                  <p className="text-sm font-mono text-[#6B7280] py-6">
                    No skills in this category match the selected tier.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {displayedSkills.map((skill) => {
                      const meta = darkTierMeta[skill.tier];
                      const href = skill.evidence?.href;
                      const isExternal = href?.startsWith("http");
                      const isRoute = href?.startsWith("/");
                      return (
                        <div
                          key={skill.name}
                          className="p-4 rounded-xl border border-[#F4F1EA]/10 bg-[#07080A] hover:border-[#E2B86B]/35 transition-colors flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-[#F4F1EA]">
                              {skill.name}
                            </span>
                            <span
                              className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                              style={{ backgroundColor: meta.dot }}
                              title={meta.label}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 text-[0.68rem] font-mono">
                            <span style={{ color: meta.text }}>{meta.label}</span>
                            {skill.evidence && href &&
                              (isRoute ? (
                                <Link
                                  href={href}
                                  className="text-[#F4F1EA]/85 hover:text-[#E2B86B] underline decoration-[#F4F1EA]/25 underline-offset-4 truncate"
                                >
                                  {skill.evidence.label} →
                                </Link>
                              ) : (
                                <a
                                  href={href}
                                  target={isExternal ? "_blank" : undefined}
                                  rel={
                                    isExternal
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                  className="text-[#F4F1EA]/85 hover:text-[#E2B86B] underline decoration-[#F4F1EA]/25 underline-offset-4 truncate"
                                >
                                  {skill.evidence.label} ↗
                                </a>
                              ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
