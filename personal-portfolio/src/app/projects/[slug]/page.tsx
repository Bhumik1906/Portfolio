import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getPublishedProjects,
} from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Navigation from "@/components/Navigation";
import ProjectDemo from "@/components/projects/DemoRegistry";
import TransitionLink from "@/components/transitions/TransitionLink";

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
    title: `${project.title} — ${personalInfo.fullName}`,
    description: project.summary,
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
  if (!project) notFound();

  const firstMedia = project.media?.[0];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navigation />

      <main className="pt-[104px] pb-20 gutter">
        <div className="max-w-[820px] mx-auto">
          <TransitionLink
            href="/#work"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--violet-text)] mb-6"
          >
            <span aria-hidden="true">←</span>
            <span>Back to selected work</span>
          </TransitionLink>

          <p className="font-mono-tech text-xs text-[var(--violet-text)] uppercase tracking-[0.14em] mb-3">
            {project.domain} · {project.year} · {project.status}
          </p>

          <h1 className="font-display font-light text-[clamp(2.8rem,6.6vw,4.6rem)] leading-[0.96] tracking-[-0.035em] text-[var(--ink)]">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-[1.68] max-w-[60ch]">
            {project.problem}
          </p>

          {/* Actions — only render buttons for verified existing links */}
          {(project.links.live || project.links.source) && (
            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm font-mono-tech">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
                >
                  <span>{project.links.liveLabel || "Open live app"}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.links.source && (
                <a
                  href={project.links.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink)] quiet-link"
                >
                  <span>{project.links.sourceLabel || "Source on GitHub"}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}

          {/* Optional authentic screenshot */}
          {firstMedia && (
            <figure className="my-10">
              <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
                <img
                  src={firstMedia.src}
                  alt={firstMedia.alt}
                  width={firstMedia.width}
                  height={firstMedia.height}
                  className="w-full h-auto block"
                />
              </div>
              {firstMedia.caption && (
                <figcaption className="mt-2.5 text-xs font-mono-tech text-[var(--ink-muted)]">
                  {firstMedia.caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Optional specialized interactive demo inside its own project */}
          {project.demoKey && (
            <div className="my-12 py-8 border-y border-[var(--line)]">
              <ProjectDemo demoKey={project.demoKey} />
            </div>
          )}

          {/* Concise engineering narrative */}
          <div className="mt-10 space-y-9 text-base leading-[1.72] text-[var(--ink-secondary)]">
            <section>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-2">
                My contribution
              </h2>
              <p className="text-[var(--ink)]/92">{project.contribution}</p>
            </section>

            <section>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-2">
                Decision — {project.decision.title}
              </h2>
              <p className="text-[var(--ink)]/92">{project.decision.body}</p>
            </section>

            <section>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-2">
                Trade-off — {project.tradeOff.title}
              </h2>
              <p className="text-[var(--ink)]/92">{project.tradeOff.body}</p>
            </section>

            <section>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-2">
                Evidence
              </h2>
              <p className="text-[var(--ink-secondary)]">{project.evidence}</p>
            </section>

            {project.technologies.length > 0 && (
              <section className="pt-6 border-t border-[var(--line)]">
                <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-2">
                  Stack
                </h2>
                <p className="text-sm font-mono-tech text-[var(--ink)]">
                  {project.technologies.join(" · ")}
                </p>
                {project.note && (
                  <p className="mt-4 text-xs font-mono-tech text-[var(--ink-muted)]">
                    {project.note}
                  </p>
                )}
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
