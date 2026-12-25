import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getPublishedProjects } from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import MouseTrail from "@/components/effects/MouseTrail";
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
    description: project.description,
    alternates: {
      canonical: `${personalInfo.portfolioUrl}projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | ${personalInfo.fullName}`,
      description: project.description,
      url: `${personalInfo.portfolioUrl}projects/${project.slug}`,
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

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F1EA]">
      <MouseTrail />
      <ReadingProgressBar />

      <header className="border-b border-[#F4F1EA]/10 bg-[#07080A]/85 backdrop-blur-xl sticky top-0 z-50">
        <Container className="h-[68px] flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="text-xs font-mono uppercase tracking-[0.14em] text-[#9BA3AF] hover:text-[#E2B86B] transition-colors inline-flex items-center gap-2"
          >
            <span>←</span>
            <span>Back to Portfolio</span>
          </Link>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-full bg-[#E2B86B] hover:bg-[#F4F1EA] text-[#07080A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Live Site</span>
              <span>↗</span>
            </a>
          )}
        </Container>
      </header>

      <main className="py-14 md:py-20">
        <Container className="max-w-4xl">
          <div className="mb-10 pb-10 border-b border-[#F4F1EA]/12">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.14em] text-[#E2B86B] mb-4">
              <span>{project.statusLabel}</span>
              <span className="text-[#F4F1EA]/25">·</span>
              <span>{project.year}</span>
              <span className="text-[#F4F1EA]/25">·</span>
              <span className="text-[#9BA3AF]">{project.category}</span>
            </div>

            <h1 className="font-serif-display text-[clamp(3.2rem,7.5vw,5.4rem)] leading-[0.95] text-[#F4F1EA]">
              {project.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#9BA3AF] leading-relaxed max-w-2xl">
              {cs.overview}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1 rounded bg-[#0E1015] border border-[#F4F1EA]/12 text-[#F4F1EA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.previewImage && (
            <div className="mb-12 rounded-2xl overflow-hidden border border-[#F4F1EA]/12 bg-[#0E1015]">
              <img
                src={project.previewImage}
                alt={`${project.title} screenshot`}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {project.interactionType === "nomi-split" && (
            <div className="mb-12">
              <NomiSplitDemo />
            </div>
          )}
          {project.interactionType === "trashdash-bin" && (
            <div className="mb-12">
              <TrashDashMiniDemo />
            </div>
          )}

          <div className="space-y-10">
            {(cs.problemStatement || cs.targetAudience) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#F4F1EA]/10">
                {cs.problemStatement && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      The Problem
                    </h2>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {cs.problemStatement}
                    </p>
                  </div>
                )}
                {cs.targetAudience && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      The Users
                    </h2>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {cs.targetAudience}
                    </p>
                  </div>
                )}
              </section>
            )}

            {(cs.contribution || cs.developmentApproach) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#F4F1EA]/10">
                {cs.contribution && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      My Contribution
                    </h2>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {cs.contribution}
                    </p>
                  </div>
                )}
                {cs.developmentApproach && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      Technology Decisions
                    </h2>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {cs.developmentApproach}
                    </p>
                  </div>
                )}
              </section>
            )}

            {cs.architecture && cs.architecture.length > 0 && (
              <section className="pb-10 border-b border-[#F4F1EA]/10">
                <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-3">
                  Technical Architecture
                </h2>
                <div className="bg-[#0E1015] border border-[#F4F1EA]/12 rounded-xl divide-y divide-[#F4F1EA]/10">
                  {cs.architecture.map((line, i) => (
                    <div key={i} className="px-5 py-3.5 text-sm font-mono text-[#F4F1EA]">
                      {line}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {cs.keyFeatures && cs.keyFeatures.length > 0 && (
              <section className="pb-10 border-b border-[#F4F1EA]/10">
                <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-3">
                  Key Features
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#CBD5E1]">
                  {cs.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-[#E2B86B] mt-0.5">—</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {((cs.technicalChallenges && cs.technicalChallenges.length > 0) ||
              (cs.solutionsImplemented && cs.solutionsImplemented.length > 0)) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#F4F1EA]/10">
                {cs.technicalChallenges && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      Engineering Challenges
                    </h2>
                    <ul className="space-y-2 text-sm text-[#CBD5E1]">
                      {cs.technicalChallenges.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {cs.solutionsImplemented && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      Solutions Implemented
                    </h2>
                    <ul className="space-y-2 text-sm text-[#CBD5E1]">
                      {cs.solutionsImplemented.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {((cs.keyLearnings && cs.keyLearnings.length > 0) ||
              (cs.futureImprovements && cs.futureImprovements.length > 0)) && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-[#F4F1EA]/10">
                {cs.keyLearnings && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      Lessons Learned
                    </h2>
                    <ul className="space-y-1.5 text-sm text-[#9BA3AF]">
                      {cs.keyLearnings.map((l, i) => (
                        <li key={i}>· {l}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {cs.futureImprovements && (
                  <div>
                    <h2 className="text-[0.7rem] font-mono uppercase tracking-[0.16em] text-[#E2B86B] mb-2">
                      Future Development
                    </h2>
                    <ul className="space-y-1.5 text-sm text-[#9BA3AF]">
                      {cs.futureImprovements.map((f, i) => (
                        <li key={i}>· {f}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 rounded-full bg-[#E2B86B] hover:bg-[#F4F1EA] text-[#07080A] text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Live Application</span>
                  <span>↗</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 rounded-full border border-[#F4F1EA]/20 hover:border-[#E2B86B] text-[#F4F1EA] text-xs font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Source Code</span>
                  <span>↗</span>
                </a>
              )}
              <Link
                href="/#work"
                className="h-11 px-5 text-xs font-mono text-[#9BA3AF] hover:text-[#E2B86B] inline-flex items-center gap-1.5 ml-auto"
              >
                <span>← All Projects</span>
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
