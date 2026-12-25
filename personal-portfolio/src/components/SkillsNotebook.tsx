"use client";

import { useState } from "react";
import { skillCategories, skillTierMeta } from "@/data/skills";
import TransitionLink from "@/components/transitions/TransitionLink";
import { TornEdgeDivider } from "@/components/sketchbook/Illustrations";

const EVIDENCE_MAP: Array<{
  skill: string;
  target: string;
  href: string;
  internal: boolean;
}> = [
  { skill: "TypeScript & Next.js", target: "Nomi", href: "/projects/nomi", internal: true },
  { skill: "JavaScript & DOM Events", target: "TrashDash", href: "/projects/trashdash", internal: true },
  { skill: "Automation Anywhere", target: "Tecnoprism", href: "#exp-tecnoprism", internal: false },
];

export default function SkillsNotebook() {
  const [activeCat, setActiveCat] = useState<string>("all");

  const visibleCategories =
    activeCat === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCat);

  return (
    <section
      id="skills"
      className="paper-band relative bg-[var(--paper-1)] text-[var(--paper-ink)]"
    >
      {/* Torn edge entering the warm ivory technical notebook sheet */}
      <TornEdgeDivider fill="#F1EFE6" bg="var(--bg)" id="skills-torn-top" />

      <div className="notebook-grid">
        <div className="max-w-[1440px] mx-auto gutter py-20 md:py-26">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--paper-violet)] mb-3">
                Chapter 03 · Toolkit
              </p>
              <h2 className="font-display font-normal text-[clamp(2.2rem,3.9vw,3.2rem)] leading-[1.02] tracking-[-0.035em] text-[var(--paper-ink)]">
                Skills tied to real work
              </h2>
              <p className="mt-4 text-sm text-[var(--paper-muted)] leading-relaxed max-w-[32ch]">
                No arbitrary percentages — every listed skill maps to coursework, internships, or shipped code.
              </p>

              {/* Evidence connector slips */}
              <div className="mt-7 space-y-2.5">
                <p className="font-hand text-lg text-[var(--paper-violet)] -rotate-1">
                  proof on paper →
                </p>
                {EVIDENCE_MAP.map((ev) =>
                  ev.internal ? (
                    <TransitionLink
                      key={ev.skill}
                      href={ev.href}
                      data-cursor="View"
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#FFFFFF]/80 border border-[var(--paper-line)] hover:border-[var(--paper-violet)] transition-colors text-xs"
                    >
                      <span className="font-medium text-[var(--paper-ink)]">
                        {ev.skill}
                      </span>
                      <span className="font-mono-tech text-[var(--paper-violet)] shrink-0">
                        {ev.target} →
                      </span>
                    </TransitionLink>
                  ) : (
                    <a
                      key={ev.skill}
                      href={ev.href}
                      data-cursor="View"
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#FFFFFF]/80 border border-[var(--paper-line)] hover:border-[var(--paper-violet)] transition-colors text-xs"
                    >
                      <span className="font-medium text-[var(--paper-ink)]">
                        {ev.skill}
                      </span>
                      <span className="font-mono-tech text-[var(--paper-violet)] shrink-0">
                        {ev.target} ↓
                      </span>
                    </a>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              {/* Notebook divider tabs */}
              <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-dashed border-[var(--paper-line)]">
                <button
                  type="button"
                  onClick={() => setActiveCat("all")}
                  className={`min-h-[38px] px-3.5 text-xs font-mono-tech border transition-colors cursor-pointer ${
                    activeCat === "all"
                      ? "bg-[#141417] text-[#F6F5F0] border-[#141417]"
                      : "bg-transparent text-[var(--paper-muted)] border-[var(--paper-line)] hover:border-[var(--paper-ink)]"
                  }`}
                >
                  All ({skillCategories.length})
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`min-h-[38px] px-3.5 text-xs font-mono-tech border transition-colors cursor-pointer ${
                      activeCat === cat.id
                        ? "bg-[#6F63E9] text-[#F6F5F0] border-[#6F63E9]"
                        : "bg-transparent text-[var(--paper-muted)] border-[var(--paper-line)] hover:border-[var(--paper-ink)]"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {visibleCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="corner-curl bg-[#FAF9F4] border border-[var(--paper-line)] p-6 shadow-[0_6px_18px_rgba(20,20,23,0.05)]"
                  >
                    <h3 className="font-display text-lg font-medium text-[var(--paper-ink)] mb-4 pb-2 border-b border-[var(--paper-line)]">
                      {cat.title}
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                      {cat.skills.map((s) => (
                        <li
                          key={s.name}
                          className="flex items-baseline justify-between gap-3"
                        >
                          <span className="text-[var(--paper-ink)]">
                            {s.name}
                          </span>
                          <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.06em] text-[var(--paper-violet)] shrink-0">
                            {skillTierMeta[s.tier].label.split(" ")[0]}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <span className="corner-curl-flap" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
