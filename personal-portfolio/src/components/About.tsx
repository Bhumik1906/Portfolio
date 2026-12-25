"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/personal";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { educationItems } from "@/data/education";
import { skillCategories, skillTierMeta } from "@/data/skills";
import { currentlyGroups, currentlyLastUpdated } from "@/data/research";
import TransitionLink from "@/components/transitions/TransitionLink";

const INDEX_HASHES = new Set([
  "#skills",
  "#education",
  "#achievements",
  "#certifications",
  "#currently",
]);

export default function About() {
  const [indexOpen, setIndexOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      if (INDEX_HASHES.has(window.location.hash)) {
        setIndexOpen(true);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const primaryEdu = educationItems.find((e) => e.primary);
  const secondaryEdu = educationItems.filter((e) => !e.primary);

  return (
    <section
      id="about"
      className="bg-[var(--bg)] text-[var(--ink)] border-t border-[var(--line)] gutter py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)] mb-3">
            About
          </p>
          <h2 className="font-display font-light text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
            Software, automation and editing
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {personalInfo.aboutParagraphs.map((p, i) => (
            <p
              key={i}
              className="text-base sm:text-[1.04rem] text-[var(--ink-secondary)] leading-[1.72] max-w-[60ch]"
            >
              {p}
            </p>
          ))}

          <div className="pt-4 border-t border-[var(--line)] text-sm text-[var(--ink-secondary)] space-y-1.5">
            <p>
              <span className="text-[var(--ink)]">Degree:</span>{" "}
              {personalInfo.degree}, {personalInfo.university} ({personalInfo.academicDuration})
            </p>
            <p>
              <span className="text-[var(--ink)]">Focus:</span>{" "}
              {personalInfo.learningNote}
            </p>
          </div>

          {/* Evidence-linked skills */}
          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono-tech">
            <TransitionLink
              href="/projects/nomi"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              <span>TypeScript → Nomi</span>
            </TransitionLink>
            <TransitionLink
              href="/projects/trashdash"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              <span>JavaScript → TrashDash</span>
            </TransitionLink>
            <a
              href="#exp-tecnoprism"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              <span>Automation Anywhere → Tecnoprism</span>
            </a>
          </div>

          {/* Full scannable archive: skills, coursework, hackathons, credentials, currently */}
          <details
            open={indexOpen}
            onToggle={(e) =>
              setIndexOpen((e.currentTarget as HTMLDetailsElement).open)
            }
            className="mt-6 pt-5 border-t border-[var(--line)] group"
          >
            <summary className="cursor-pointer min-h-[44px] inline-flex items-center gap-2 text-sm text-[var(--ink)] hover:text-[var(--violet-text)] list-none transition-colors">
              <span className="transition-transform group-open:rotate-90 text-xs text-[var(--violet-text)]">
                ▸
              </span>
              <span>Full index — skills, coursework, hackathons &amp; credentials</span>
            </summary>

            <div className="mt-7 space-y-10 text-sm">
              {/* Skills by category with honest tier */}
              <div id="skills">
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-4">
                  Skills (evidence-based)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {skillCategories.map((cat) => (
                    <div key={cat.id} className="space-y-1.5">
                      <h4 className="font-medium text-[var(--ink)]">
                        {cat.title}
                      </h4>
                      <ul className="space-y-1 text-xs text-[var(--ink-secondary)]">
                        {cat.skills.map((s) => (
                          <li key={s.name} className="flex items-baseline justify-between gap-2">
                            <span>{s.name}</span>
                            <span className="font-mono-tech text-[0.64rem] text-[var(--ink-muted)] shrink-0">
                              {skillTierMeta[s.tier].label.split(" ")[0]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coursework & school */}
              <div id="education">
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3">
                  Coursework &amp; school
                </h3>
                {primaryEdu?.coursework && (
                  <p className="text-[var(--ink-secondary)] leading-relaxed mb-2">
                    {primaryEdu.coursework.join(" · ")}
                  </p>
                )}
                <div className="space-y-1 text-xs text-[var(--ink-muted)]">
                  {secondaryEdu.map((s) => (
                    <p key={s.id}>
                      {s.institution} — {s.qualification}
                      {s.score ? ` (${s.score})` : ""}
                    </p>
                  ))}
                </div>
              </div>

              {/* Hackathons */}
              <div id="achievements">
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3">
                  Hackathons &amp; recognition
                </h3>
                <ul className="divide-y divide-[var(--line)]">
                  {achievements.map((a) => (
                    <li
                      key={a.id}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <span className="text-[var(--ink)]">
                        {a.title}{" "}
                        <span className="text-[var(--ink-secondary)]">
                          — {a.badge}
                        </span>
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0">
                        {a.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div id="certifications">
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3">
                  Certifications &amp; workshops
                </h3>
                <ul className="divide-y divide-[var(--line)]">
                  {certifications.map((c) => (
                    <li
                      key={c.id}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <span className="text-[var(--ink)]">{c.title}</span>
                        <span className="block sm:inline sm:ml-2 text-xs text-[var(--ink-muted)]">
                          {c.type} · {c.issuer}
                        </span>
                      </div>
                      <div className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0 flex items-center gap-3">
                        <span>{c.date}</span>
                        {c.verifyUrl && (
                          <a
                            href={c.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--violet-text)] hover:underline"
                          >
                            Verify ↗
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Currently */}
              <div id="currently">
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)]">
                    Currently
                  </h3>
                  <span className="font-mono-tech text-[0.66rem] text-[var(--ink-muted)]">
                    Updated {currentlyLastUpdated}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs text-[var(--ink-secondary)]">
                  {currentlyGroups.map((g) => (
                    <div key={g.label}>
                      <h4 className="font-medium text-[var(--ink)] mb-1.5">
                        {g.label}
                      </h4>
                      <ul className="space-y-1">
                        {g.items.map((item) => (
                          <li key={item}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
