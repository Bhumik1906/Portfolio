"use client";

import Link from "next/link";
import { personalInfo } from "@/data/personal";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { educationItems } from "@/data/education";
import { currentlyGroups, currentlyLastUpdated } from "@/data/research";
import Container from "@/components/ui/Container";

export default function About() {
  const primaryEdu = educationItems.find((e) => e.primary);
  const secondaryEdu = educationItems.filter((e) => !e.primary);

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-b border-[var(--line)]"
    >
      <Container className="max-w-[1280px] space-y-20">
        {/* About + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
              04 / About
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
              Curious about how systems, markets and products fit together.
            </h2>

            <div className="mt-8 surface-card rounded-2xl p-6">
              <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
                Education · {primaryEdu?.duration}
              </span>
              <h3 className="font-display text-lg font-semibold text-[var(--ink)] mt-1.5">
                {primaryEdu?.institution}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                {primaryEdu?.qualification} — {primaryEdu?.detail}
              </p>
              {primaryEdu?.coursework && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {primaryEdu.coursework.map((c) => (
                    <span
                      key={c}
                      className="text-[0.66rem] font-mono-tech px-2 py-1 rounded bg-[var(--surface-elevated)] text-[var(--ink-secondary)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {secondaryEdu.length > 0 && (
                <details className="mt-4 pt-3 border-t border-[var(--line)]">
                  <summary className="cursor-pointer text-xs font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)]">
                    Secondary schooling
                  </summary>
                  <div className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                    {secondaryEdu.map((s) => (
                      <p key={s.id}>
                        {s.institution} — {s.qualification} ({s.score})
                      </p>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {personalInfo.aboutParagraphs.map((p, i) => (
              <p
                key={i}
                className="text-base md:text-[1.08rem] text-[var(--ink-secondary)] leading-[1.78] max-w-[60ch]"
              >
                {p}
              </p>
            ))}

            {/* Playground Teaser */}
            <Link
              href="/playground"
              data-cursor="LAB"
              className="mt-6 block surface-card rounded-2xl p-6 group hover:border-[var(--accent)] transition-colors"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
                    Interactive Laboratory
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink)] mt-1 group-hover:text-[var(--accent)] transition-colors">
                    Explore the Engineering Playground →
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    Sorting algorithm visualizer, compound growth simulator, and RPA automation workflow demo.
                  </p>
                </div>
              </div>
            </Link>

            {/* Now / Currently */}
            <div id="currently" className="pt-8 border-t border-[var(--line)]">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  Now
                </h3>
                <span className="text-[0.68rem] font-mono-tech text-[var(--ink-muted)]">
                  Updated {currentlyLastUpdated}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {currentlyGroups.map((g) => (
                  <div key={g.label}>
                    <h4 className="font-display text-sm font-semibold text-[var(--ink)] mb-2">
                      {g.label}
                    </h4>
                    <ul className="space-y-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {g.items.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hackathons & Certifications */}
        <div
          id="achievements"
          className="pt-16 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-6">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-5">
              Hackathons &amp; Recognition
            </h3>
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {achievements.map((a) => (
                <div key={a.id} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[var(--ink)]">
                      {a.title}
                    </h4>
                    <span className="text-[0.66rem] font-mono-tech text-[var(--accent)]">
                      {a.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {a.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div id="certifications" className="lg:col-span-6">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-5">
              Certifications &amp; Workshops
            </h3>
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {certifications.map((c) => (
                <div key={c.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--ink)]">
                      {c.title}
                    </h4>
                    <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                      {c.type} · {c.issuer}
                    </p>
                  </div>
                  <div className="text-[0.68rem] font-mono-tech text-[var(--ink-muted)] shrink-0 flex items-center gap-3">
                    <span>{c.date}</span>
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] hover:underline"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
