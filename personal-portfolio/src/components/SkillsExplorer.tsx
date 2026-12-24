"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories, skillTierMeta, SkillTier } from "@/data/skills";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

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
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="03 / Skills"
          title="Where I have used them."
          description="Grouped by domain and honest tier — linking directly to the projects, internships, and coursework where each skill was applied."
        />

        {/* Tier filter */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-5 border-b border-[#111318]/10">
          <button
            type="button"
            onClick={() => setTierFilter("all")}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
              tierFilter === "all"
                ? "bg-[#111318] text-white border-[#111318]"
                : "bg-white text-[#4B5262] border-[#111318]/15 hover:text-[#111318]"
            }`}
          >
            All Tiers
          </button>

          {(["professional", "project", "academic", "learning"] as SkillTier[]).map(
            (tier) => {
              const meta = skillTierMeta[tier];
              const active = tierFilter === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(active ? "all" : tier)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono border transition-colors"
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
            }
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Categories */}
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
                  className={`text-left px-4 py-3 rounded-lg transition-colors shrink-0 lg:shrink flex items-center justify-between gap-3 border ${
                    active
                      ? "bg-[#111318] text-white border-[#111318]"
                      : cat.secondary
                      ? "text-[#6B7280] border-transparent hover:bg-white"
                      : "text-[#374151] border-transparent hover:bg-white hover:border-[#111318]/10"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                    {cat.shortTitle}
                  </span>
                  <span
                    className={`text-[0.65rem] font-mono hidden lg:inline ${
                      active ? "text-[#8AD1C1]" : "text-[#6B7280]"
                    }`}
                  >
                    {String(cat.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Evidence Grid */}
          <div className="lg:col-span-8 bg-white border border-[#111318]/12 rounded-xl p-6 sm:p-8 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${tierFilter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-5 pb-4 border-b border-[#111318]/10">
                  <h3 className="font-serif-display text-3xl text-[#111318]">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm text-[#4B5262] mt-1">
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
                      const meta = skillTierMeta[skill.tier];
                      const href = skill.evidence?.href;
                      const isExternal = href?.startsWith("http");
                      const isRoute = href?.startsWith("/");
                      return (
                        <div
                          key={skill.name}
                          className="p-4 rounded-lg border border-[#111318]/10 bg-[#FAF9F6] flex flex-col justify-between gap-2"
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
                            {skill.evidence && href &&
                              (isRoute ? (
                                <Link
                                  href={href}
                                  className="text-[#111318] hover:text-[#0F5C4D] underline decoration-[#111318]/25 underline-offset-4 truncate"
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
                                  className="text-[#111318] hover:text-[#0F5C4D] underline decoration-[#111318]/25 underline-offset-4 truncate"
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
