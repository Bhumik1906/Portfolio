"use client";

import Link from "next/link";
import { getPublishedProjects, hasPublicLiveLink } from "@/data/projects";
import Container from "@/components/ui/Container";
import TiltSurface from "@/components/effects/TiltSurface";
import NomiSplitDemo from "@/components/interactions/NomiSplitDemo";
import TrashDashMiniDemo from "@/components/interactions/TrashDashMiniDemo";

export default function WorkShowcase() {
  const projects = getPublishedProjects();
  const nomi = projects.find((p) => p.slug === "nomi");
  const trashdash = projects.find((p) => p.slug === "trashdash");

  return (
    <section
      id="work"
      className="py-20 md:py-28 border-b border-[var(--line)]"
    >
      <Container className="max-w-[1280px]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
              01 / Selected Work
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--ink)]">
              Product Exhibition
            </h2>
          </div>
          <p className="text-sm md:text-base text-[var(--ink-secondary)] max-w-md leading-relaxed">
            Real projects built to solve concrete problems — try the working logic directly before reading each case study.
          </p>
        </div>

        <div className="space-y-12">
          {/* Exhibition 01 — Nomi */}
          {nomi && (
            <TiltSurface
              intensity={2.2}
              className="rounded-3xl surface-card overflow-hidden"
            >
              <article
                id="project-nomi"
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono-tech text-xs text-[var(--ink-muted)] mb-4">
                      <span className="text-[var(--accent)]">
                        01 · {nomi.category}
                      </span>
                      <span>{nomi.year}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                      {nomi.title}
                    </h3>
                    <p className="mt-2 font-display text-lg text-[var(--accent)]">
                      {nomi.spreadHeadline}
                    </p>
                    <p className="mt-4 text-sm sm:text-[0.95rem] text-[var(--ink-secondary)] leading-relaxed">
                      {nomi.spreadSummary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {nomi.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[0.7rem] font-mono-tech px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${nomi.slug}`}
                      data-cursor="READ"
                      className="h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      <span>Read Case Study</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    {nomi.sourceUrl && (
                      <a
                        href={nomi.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CODE"
                        className="h-10 px-4 rounded-full border border-[var(--line-strong)] text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--accent)] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Live Interactive Bill-Splitter */}
                <div className="lg:col-span-7 p-7 sm:p-10 border-t lg:border-t-0 lg:border-l border-[var(--line)] bg-[var(--bg)]/45">
                  <NomiSplitDemo variant="case-study" />
                </div>
              </article>
            </TiltSurface>
          )}

          {/* Exhibition 02 — TrashDash */}
          {trashdash && (
            <TiltSurface
              intensity={2.2}
              className="rounded-3xl surface-card overflow-hidden"
            >
              <article
                id="project-trashdash"
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono-tech text-xs text-[var(--ink-muted)] mb-4">
                      <span className="text-[var(--accent)]">
                        02 · {trashdash.category}
                      </span>
                      <span>{trashdash.year}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                      {trashdash.title}
                    </h3>
                    <p className="mt-2 font-display text-lg text-[var(--accent)]">
                      {trashdash.spreadHeadline}
                    </p>
                    <p className="mt-4 text-sm sm:text-[0.95rem] text-[var(--ink-secondary)] leading-relaxed">
                      {trashdash.spreadSummary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {trashdash.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[0.7rem] font-mono-tech px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                    {hasPublicLiveLink(trashdash) && trashdash.liveUrl && (
                      <a
                        href={trashdash.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="PLAY"
                        className="h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                      >
                        <span>Play TrashDash</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    <Link
                      href={`/projects/${trashdash.slug}`}
                      data-cursor="READ"
                      className="h-10 px-5 rounded-full border border-[var(--line-strong)] text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Case Study</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    {trashdash.sourceUrl && (
                      <a
                        href={trashdash.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CODE"
                        className="h-10 px-3 text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)] inline-flex items-center gap-1 ml-auto"
                      >
                        <span>Project Folder</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Live Interactive 4-Bin Sorter */}
                <div className="lg:col-span-7 p-7 sm:p-10 border-t lg:border-t-0 lg:border-l border-[var(--line)] bg-[var(--bg)]/45 flex flex-col justify-center">
                  <TrashDashMiniDemo />
                </div>
              </article>
            </TiltSurface>
          )}
        </div>
      </Container>
    </section>
  );
}
