import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getPublishedProjects,
  hasPublicLiveLink,
} from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Navigation from "@/components/Navigation";
import Container from "@/components/ui/Container";
import NomiSplitDemo from "@/components/interactions/NomiSplitDemo";
import TrashDashMiniDemo from "@/components/interactions/TrashDashMiniDemo";

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study | ${personalInfo.fullName}`,
    description: project.spreadSummary,
    alternates: {
      canonical: `${personalInfo.portfolioUrl}projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) notFound();

  const cs = project.caseStudy;
  const showPublicLive = hasPublicLiveLink(project) && Boolean(project.liveUrl);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navigation />

      <main className="pt-[112px] pb-20">
        <Container className="max-w-[820px]">
          <Link
            href="/#work"
            className="text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 mb-6"
          >
            <span>← Back to selected work</span>
          </Link>

          <p className="font-mono-tech text-xs text-[var(--accent)] uppercase tracking-[0.14em] mb-3">
            {project.category} · {project.year}
          </p>

          <h1 className="font-display text-[clamp(2.8rem,6.4vw,4.5rem)] font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
            {project.title}
          </h1>

          <p className="mt-5 text-lg text-[var(--ink-secondary)] leading-[1.68]">
            {cs.problem}
          </p>

          <div className="my-12 p-6 sm:p-8 rounded-2xl surface-card">
            {project.interactionType === "nomi-split" && (
              <NomiSplitDemo variant="case-study" />
            )}
            {project.interactionType === "trashdash-bin" && (
              <TrashDashMiniDemo />
            )}
          </div>

          <div className="space-y-9 text-base leading-[1.72] text-[var(--ink-secondary)]">
            <section>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                My contribution
              </h2>
              <p className="text-[var(--ink)]/90">{cs.contribution}</p>
            </section>

            <section>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                Decision — {cs.decision.title}
              </h2>
              <p className="text-[var(--ink)]/90">{cs.decision.body}</p>
            </section>

            <section>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                Trade-off — {cs.tradeOff.title}
              </h2>
              <p className="text-[var(--ink)]/90">{cs.tradeOff.body}</p>
            </section>

            <section className="pt-6 border-t border-[var(--line)]">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                Stack
              </h2>
              <p className="text-sm font-mono-tech text-[var(--ink)]">
                {project.technologies.join(" · ")}
              </p>
              {cs.note && (
                <p className="mt-4 text-xs font-mono-tech text-[var(--ink-muted)]">
                  {cs.note}
                </p>
              )}
            </section>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              {showPublicLive && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Play {project.title} ↗
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-5 rounded-full border border-[var(--line-strong)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink)] inline-flex items-center gap-1.5"
                >
                  {project.sourceLabel || "Source on GitHub"} ↗
                </a>
              )}
              <Link
                href="/#work"
                className="text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)] sm:ml-auto"
              >
                ← All Projects
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
