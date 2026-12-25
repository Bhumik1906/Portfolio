"use client";

import Link from "next/link";
import { useState } from "react";
import { skillCategories, skillTierMeta, SkillTier } from "@/data/skills";
import Container from "@/components/ui/Container";

const HUBS = [
  { id: "engineering", label: "Engineering", x: 50, y: 20, cats: ["programming", "cs", "development", "data-infra"] },
  { id: "finance", label: "Finance", x: 82, y: 50, cats: ["programming", "business-automation"] },
  { id: "business", label: "Business", x: 50, y: 80, cats: ["business-automation", "data-infra"] },
  { id: "creativity", label: "Creativity", x: 18, y: 50, cats: ["creative", "development"] },
];

const HUB_INSIGHTS: Record<string, string> = {
  engineering: "C++, JavaScript, TypeScript, Next.js, and CS fundamentals applied in Nomi, TrashDash, and PDEU coursework.",
  finance: "Whole-paisa bill-splitting logic, interest in FinTech, financial markets, and fraud detection.",
  business: "Automation Anywhere bots during Tecnoprism RPA training plus Business Analysis & Process Management.",
  creativity: "Commercial editing and design delivered for 50+ freelance clients (separate studio site).",
};

export default function SkillConstellation() {
  const [selectedHub, setSelectedHub] = useState<string>("engineering");
  const [tierFilter, setTierFilter] = useState<"all" | SkillTier>("all");

  const activeHub = HUBS.find((h) => h.id === selectedHub) || HUBS[0];
  const visibleCats = skillCategories.filter((c) => activeHub.cats.includes(c.id));

  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-b border-[var(--line)]"
    >
      <Container className="max-w-[1280px]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
              03 / Knowledge Graph
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--ink)]">
              Skills &amp; Evidence
            </h2>
          </div>
          <p className="text-sm md:text-base text-[var(--ink-secondary)] max-w-md">
            Select a discipline node to see how capabilities connect to real projects, internships, and coursework. No arbitrary percentage bars.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive SVG Constellation */}
          <div className="lg:col-span-5 surface-card rounded-3xl p-6 sm:p-8">
            <svg viewBox="0 0 100 100" className="w-full h-auto max-w-[340px] mx-auto" role="group" aria-label="Interactive discipline constellation">
              {/* Connecting lines */}
              {HUBS.map((a, i) =>
                HUBS.slice(i + 1).map((b) => {
                  const highlighted = a.id === selectedHub || b.id === selectedHub;
                  return (
                    <line
                      key={`${a.id}-${b.id}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={highlighted ? "var(--accent)" : "var(--line-strong)"}
                      strokeWidth={highlighted ? 0.8 : 0.4}
                      opacity={highlighted ? 0.7 : 0.45}
                    />
                  );
                })
              )}

              {/* Center core */}
              <circle cx="50" cy="50" r="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="0.6" />
              <text
                x="50"
                y="51.2"
                textAnchor="middle"
                fontSize="4"
                fill="var(--ink)"
                className="font-mono-tech font-medium"
              >
                BS
              </text>

              {/* Outer interactive nodes */}
              {HUBS.map((node) => {
                const active = node.id === selectedHub;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={active}
                    onClick={() => setSelectedHub(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedHub(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={active ? 10 : 8}
                      fill={active ? "var(--accent)" : "var(--surface-elevated)"}
                      stroke={active ? "var(--accent)" : "var(--line-strong)"}
                      strokeWidth="0.7"
                    />
                    <text
                      x={node.x}
                      y={node.y + (node.y < 30 ? -12.5 : node.y > 70 ? 15.5 : 13.5)}
                      textAnchor="middle"
                      fontSize="4.2"
                      fill={active ? "var(--accent)" : "var(--ink-secondary)"}
                      className="font-mono-tech"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-5 pt-5 border-t border-[var(--line)]">
              <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
                {activeHub.label} Node
              </span>
              <p className="text-sm text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
                {HUB_INSIGHTS[activeHub.id]}
              </p>
            </div>
          </div>

          {/* Accessible Conventional Skill List */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTierFilter("all")}
                className={`px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                  tierFilter === "all"
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold"
                    : "border-[var(--line)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                All Tiers
              </button>
              {(["professional", "project", "academic", "learning"] as SkillTier[]).map((tier) => {
                const active = tierFilter === tier;
                const meta = skillTierMeta[tier];
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(active ? "all" : tier)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                      active
                        ? "bg-[var(--surface-elevated)] text-[var(--ink)] border-[var(--accent)]"
                        : "border-[var(--line)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {visibleCats.map((cat) => {
                const items =
                  tierFilter === "all"
                    ? cat.skills
                    : cat.skills.filter((s) => s.tier === tierFilter);
                if (items.length === 0) return null;
                return (
                  <div key={cat.id} className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                        {cat.title}
                      </h3>
                      <span className="font-mono-tech text-[0.66rem] text-[var(--ink-muted)]">
                        {items.length} skills
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {items.map((skill) => {
                        const meta = skillTierMeta[skill.tier];
                        const href = skill.evidence?.href;
                        const isRoute = href?.startsWith("/");
                        const isExt = href?.startsWith("http");
                        return (
                          <div
                            key={skill.name}
                            className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex flex-col gap-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-[var(--ink)]">
                                {skill.name}
                              </span>
                              <span className="text-[0.6rem] font-mono-tech text-[var(--ink-muted)] shrink-0">
                                {meta.label.split(" ")[0]}
                              </span>
                            </div>
                            {skill.evidence && href &&
                              (isRoute ? (
                                <Link
                                  href={href}
                                  className="text-[0.68rem] font-mono-tech text-[var(--accent)] hover:underline"
                                >
                                  {skill.evidence.label} →
                                </Link>
                              ) : (
                                <a
                                  href={href}
                                  target={isExt ? "_blank" : undefined}
                                  rel={isExt ? "noopener noreferrer" : undefined}
                                  className="text-[0.68rem] font-mono-tech text-[var(--accent)] hover:underline"
                                >
                                  {skill.evidence.label} ↗
                                </a>
                              ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
