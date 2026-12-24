"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories, skillLevelMeta, SkillLevel } from "@/data/skills";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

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
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <SectionHeader
          eyebrow="04 / CAPABILITIES"
          title="SKILLS EXPLORER"
          description="Explore skills by discipline, clearly separated into professionally applied, academic/project, and currently learning tiers — linked to evidence where available."
        />

        {/* Legend / Proficiency Filter */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-6 border-b border-white/[0.08]">
          <button
            type="button"
            onClick={() => setLevelFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              levelFilter === "all"
                ? "bg-white text-black border-white font-semibold"
                : "bg-transparent text-[#94a3b8] border-white/15 hover:text-white"
            }`}
          >
            All Tiers
          </button>

          {(["applied", "academic", "learning"] as SkillLevel[]).map((level) => {
            const meta = skillLevelMeta[level];
            const active = levelFilter === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setLevelFilter(active ? "all" : level)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all"
                style={{
                  borderColor: active ? meta.dot : meta.border,
                  backgroundColor: active ? meta.bg : "transparent",
                  color: active ? "#ffffff" : meta.text,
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
          {/* Category Rail */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 -mx-2 px-2"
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
                  data-cursor="OPEN"
                  className={`relative text-left px-4 py-3 rounded-xl transition-colors shrink-0 lg:shrink flex items-center justify-between gap-3 border ${
                    active
                      ? "text-white border-white/15 bg-white/[0.04]"
                      : "text-[#8a8a99] hover:text-white border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                    {cat.shortTitle}
                  </span>
                  <span className="text-[0.65rem] font-mono text-[#64748b] hidden lg:inline">
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="skill-cat-indicator"
                      className="hidden lg:block absolute left-0 top-2.5 bottom-2.5 w-[2px] rounded-full bg-[#6c63ff]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div className="lg:col-span-8 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${levelFilter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm text-[#94a3b8] mt-1.5 max-w-xl">
                    {activeCategory.description}
                  </p>
                </div>

                {displayedSkills.length === 0 ? (
                  <p className="text-sm font-mono text-[#71717a] py-8 border-t border-white/[0.06]">
                    No skills in this category match the selected tier filter.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {displayedSkills.map((skill) => {
                      const meta = skillLevelMeta[skill.level];
                      const isExternal = skill.evidence?.href.startsWith("http");
                      return (
                        <div
                          key={skill.name}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between gap-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-sm font-semibold text-white">
                              {skill.name}
                            </span>
                            <span
                              className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                              title={meta.label}
                              style={{ backgroundColor: meta.dot }}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 text-[0.68rem] font-mono">
                            <span style={{ color: meta.text }}>{meta.label}</span>

                            {skill.evidence && (
                              <a
                                href={skill.evidence.href}
                                target={isExternal ? "_blank" : undefined}
                                rel={isExternal ? "noopener noreferrer" : undefined}
                                className="text-[#94a3b8] hover:text-white underline decoration-white/20 hover:decoration-white underline-offset-4 transition-colors truncate"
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
