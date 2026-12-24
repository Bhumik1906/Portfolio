"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories, SkillLevel } from "@/data/skills";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const lightLevelMeta: Record<
  SkillLevel,
  { label: string; dot: string; text: string; bg: string; border: string }
> = {
  applied: {
    label: "Applied Professionally",
    dot: "#0F5C4D",
    text: "#0F5C4D",
    bg: "#E8F2EF",
    border: "rgba(15, 92, 77, 0.28)",
  },
  academic: {
    label: "Academic & Project Experience",
    dot: "#1D4ED8",
    text: "#1E40AF",
    bg: "#EFF6FF",
    border: "rgba(29, 78, 216, 0.22)",
  },
  learning: {
    label: "Currently Learning",
    dot: "#6B7280",
    text: "#4B5262",
    bg: "#F3F1EC",
    border: "rgba(17, 19, 24, 0.14)",
  },
};

export default function SkillsExplorer() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [levelFilter, setLevelFilter] = useState<"all" | SkillLevel>("all");

  const activeCategory =
    skillCategories.find((c) => c.id === activeId) || skillCategories[0];

  const displayedSkills =
    levelFilter === "all"
      ? activeCategory.skills
      : activeCategory.skills.filter((s) => s.level === levelFilter);

  return (
    <section
      id="skills"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="04 / Capabilities"
          title="Skills Explorer"
          description="Explore skills by discipline, separated into professionally applied, academic/project, and currently learning tiers — linked to evidence where available."
        />

        {/* Tier Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-9 pb-6 border-b border-[#111318]/10">
          <button
            type="button"
            onClick={() => setLevelFilter("all")}
            className={`px-3.5 py-1.5 rounded-md text-xs font-mono border transition-colors ${
              levelFilter === "all"
                ? "bg-[#111318] text-white border-[#111318]"
                : "bg-white text-[#4B5262] border-[#111318]/15 hover:text-[#111318]"
            }`}
          >
            All Tiers
          </button>

          {(["applied", "academic", "learning"] as SkillLevel[]).map((level) => {
            const meta = lightLevelMeta[level];
            const active = levelFilter === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setLevelFilter(active ? "all" : level)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-mono border transition-all"
                style={{
                  borderColor: active ? meta.dot : meta.border,
                  backgroundColor: active ? meta.bg : "#FFFFFF",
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
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Category List */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="lg:col-span-4 flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0"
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
                  className={`relative text-left px-4 py-3 rounded-lg transition-colors shrink-0 lg:shrink flex items-center justify-between gap-3 border ${
                    active
                      ? "bg-[#111318] text-white border-[#111318]"
                      : "bg-transparent text-[#4B5262] hover:bg-white border-transparent hover:border-[#111318]/10"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                    {cat.shortTitle}
                  </span>
                  <span
                    className={`text-[0.66rem] font-mono hidden lg:inline ${
                      active ? "text-[#8AD1C1]" : "text-[#6B7280]"
                    }`}
                  >
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div className="lg:col-span-8 bg-white border border-[#111318]/12 rounded-xl p-6 sm:p-8 min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${levelFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-6 pb-5 border-b border-[#111318]/10">
                  <h3 className="font-serif-display text-3xl text-[#111318] leading-tight">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm text-[#4B5262] mt-1">
                    {activeCategory.description}
                  </p>
                </div>

                {displayedSkills.length === 0 ? (
                  <p className="text-sm font-mono text-[#6B7280] py-6">
                    No skills in this category match the selected tier filter.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {displayedSkills.map((skill) => {
                      const meta = lightLevelMeta[skill.level];
                      const isExternal = skill.evidence?.href.startsWith("http");
                      return (
                        <div
                          key={skill.name}
                          className="p-4 rounded-lg border border-[#111318]/10 bg-[#FAF9F6] flex flex-col justify-between gap-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-[#111318]">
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
                            {skill.evidence && (
                              <a
                                href={skill.evidence.href}
                                target={isExternal ? "_blank" : undefined}
                                rel={
                                  isExternal ? "noopener noreferrer" : undefined
                                }
                                className="text-[#111318] hover:text-[#0F5C4D] underline decoration-[#111318]/25 underline-offset-4 truncate"
                              >
                                {skill.evidence.label} ↗
                              </a>
                            )}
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
