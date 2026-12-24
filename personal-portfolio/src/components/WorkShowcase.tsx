"use client";

import { useEffect, useState } from "react";
import { softwareProjects, SoftwareProject } from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import CaseStudyModal from "@/components/CaseStudyModal";

export default function WorkShowcase({
  externalCaseStudySlug,
  onClearExternalCaseStudy,
}: {
  externalCaseStudySlug?: string | null;
  onClearExternalCaseStudy?: () => void;
}) {
  const [activeCaseStudy, setActiveCaseStudy] =
    useState<SoftwareProject | null>(null);

  const visibleSoftware = softwareProjects.filter((p) => p.visible);

  useEffect(() => {
    if (!externalCaseStudySlug) return;
    const found = visibleSoftware.find((p) => p.slug === externalCaseStudySlug);
    if (found) setActiveCaseStudy(found);
    onClearExternalCaseStudy?.();
  }, [externalCaseStudySlug, onClearExternalCaseStudy, visibleSoftware]);

  return (
    <section
      id="work"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="02 / Selected Work"
          title="Software Projects"
          description="Practical web applications and hackathon builds engineered with clean architecture, clarity, and responsive design."
        />

        {/* Two-column editorial project grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleSoftware.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenCaseStudy={() => setActiveCaseStudy(project)}
            />
          ))}
        </div>

        {/* Dedicated Video Portfolio Banner */}
        <div className="mt-12 p-7 sm:p-9 rounded-xl bg-[#111318] text-[#F7F5F0] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#8AD1C1] block mb-2">
              Separate Creative Portfolio
            </span>
            <h3 className="font-serif-display text-3xl sm:text-4xl leading-none">
              Video Editing &amp; Motion Graphics
            </h3>
            <p className="text-sm text-[#D1D5DB] mt-2.5 max-w-xl leading-relaxed">
              Commercial startup reels, brand collaborations, VFX edits, and motion design work are showcased on a dedicated dark cinema portfolio.
            </p>
          </div>

          <a
            href={personalInfo.videoPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-6 shrink-0 rounded-md bg-[#F7F5F0] hover:bg-white text-[#111318] text-xs font-semibold tracking-wide uppercase inline-flex items-center gap-2 transition-colors self-start md:self-center"
          >
            <span>Visit bhumik1906.vercel.app</span>
            <span>↗</span>
          </a>
        </div>
      </Container>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: SoftwareProject;
  index: number;
  onOpenCaseStudy: () => void;
}) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <article
      id={`project-${project.slug}`}
      className="bg-white border border-[#111318]/12 rounded-xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_12px_40px_rgba(17,19,24,0.06)]"
    >
      {/* Preview Frame */}
      <div className="bg-[#EFECE4] border-b border-[#111318]/10 p-5 sm:p-6">
        <div
          className={`mx-auto rounded-lg overflow-hidden border border-[#111318]/15 bg-white transition-all duration-300 ${
            view === "mobile" ? "max-w-[240px]" : "w-full"
          }`}
        >
          {/* Minimal Browser Bar */}
          <div className="h-8 px-3 bg-[#F5F4F0] border-b border-[#111318]/10 flex items-center justify-between gap-2 text-[0.62rem] font-mono text-[#6B7280]">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
              <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
              <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
            </div>
            <span className="truncate">
              {project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setView("desktop")}
                className={`px-1.5 py-0.5 rounded ${
                  view === "desktop"
                    ? "bg-[#111318] text-white"
                    : "text-[#6B7280] hover:text-[#111318]"
                }`}
              >
                Web
              </button>
              <button
                type="button"
                onClick={() => setView("mobile")}
                className={`px-1.5 py-0.5 rounded ${
                  view === "mobile"
                    ? "bg-[#111318] text-white"
                    : "text-[#6B7280] hover:text-[#111318]"
                }`}
              >
                App
              </button>
            </div>
          </div>

          {project.previewType === "image" && project.previewImage ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block overflow-hidden bg-[#F7F5F0] ${
                view === "mobile" ? "aspect-[9/14]" : "aspect-[16/10]"
              }`}
            >
              <img
                src={project.previewImage}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </a>
          ) : (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col justify-between p-5 bg-[#FAFBF9] ${
                view === "mobile" ? "aspect-[9/14]" : "aspect-[16/10]"
              }`}
            >
              <div className="flex items-center justify-between text-[0.65rem] font-mono">
                <span className="font-semibold text-[#111318] tracking-wider">
                  NOMI FINANCE
                </span>
                <span className="px-2 py-0.5 rounded bg-[#E8F2EF] text-[#0F5C4D]">
                  Calm Tech
                </span>
              </div>

              <div className="my-auto py-3">
                <div className="font-serif-display text-2xl sm:text-3xl leading-tight text-[#111318]">
                  Minimalist expense tracker &amp; bill splitter.
                </div>
                <p className="text-xs text-[#4B5262] mt-2 leading-relaxed">
                  Equal, exact, percentage, and custom splits computed in integer minor units (paise/cents) for penny-perfect accuracy.
                </p>
              </div>

              <div className="pt-3 border-t border-[#111318]/10 flex items-center justify-between text-[0.65rem] font-mono text-[#6B7280]">
                <span>Next.js 16 · Supabase</span>
                <span className="text-[#0F5C4D]">Open ↗</span>
              </div>
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[0.7rem] font-mono mb-2.5">
            <span className="text-[#0F5C4D] font-medium">
              {String(index + 1).padStart(2, "0")} — {project.status}
            </span>
            <span className="text-[#6B7280]">{project.year}</span>
          </div>

          <h3 className="font-serif-display text-3xl text-[#111318] leading-tight">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-[#6B7280] mt-1 mb-4">
            {project.category}
          </p>

          <p className="text-sm text-[#4B5262] leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-[#F3F1EC] text-[#374151]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-[#111318]/10 flex flex-wrap items-center gap-2.5">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Live Site</span>
              <span>↗</span>
            </a>
          )}

          {project.caseStudy && (
            <button
              type="button"
              onClick={onOpenCaseStudy}
              className="h-9 px-4 rounded-md border border-[#111318]/20 hover:border-[#111318] text-[#111318] text-xs font-medium transition-colors"
            >
              Case Study
            </button>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3 text-xs font-mono text-[#525866] hover:text-[#0F5C4D] transition-colors inline-flex items-center gap-1 ml-auto"
            >
              <span>GitHub</span>
              <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
