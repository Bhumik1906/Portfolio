"use client";

import { useEffect, useRef, useState } from "react";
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
      className="section-padding relative border-t border-white/[0.06] overflow-hidden"
    >
      <Container>
        <SectionHeader
          eyebrow="02 / SELECTED WORK"
          title="SOFTWARE PROJECTS"
          description="Web applications and hackathon builds focused on practical utility, clean architecture, and thoughtful user experience."
        />

        <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {visibleSoftware.map((project, index) => (
            <SoftwareProjectRow
              key={project.id}
              project={project}
              index={index}
              total={visibleSoftware.length}
              onOpenCaseStudy={() => setActiveCaseStudy(project)}
            />
          ))}
        </div>

        {/* Clean cross-link to the separate Video Editing Portfolio */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[0.68rem] font-mono tracking-[0.2em] uppercase text-[#10b981] block mb-1.5">
              Separate Creative Portfolio
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Video Editing &amp; Motion Graphics
            </h3>
            <p className="text-sm text-[#94a3b8] mt-1 max-w-xl">
              My commercial reels, brand collaborations, VFX edits, and motion design work live on a dedicated portfolio site.
            </p>
          </div>

          <a
            href={personalInfo.videoPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="h-11 px-6 shrink-0 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 transition-all self-start sm:self-center"
          >
            <span>Visit Video Portfolio</span>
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

function SoftwareProjectRow({
  project,
  index,
  total,
  onOpenCaseStudy,
}: {
  project: SoftwareProject;
  index: number;
  total: number;
  onOpenCaseStudy: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"desktop" | "mobile">("desktop");
  const isReversed = index % 2 === 1;
  const projectNumber = String(index + 1).padStart(2, "0");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !windowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -2;
    const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 2.5;
    windowRef.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleMouseLeave = () => {
    if (windowRef.current) {
      windowRef.current.style.transform =
        "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <div
      id={`project-${project.slug}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative py-14 sm:py-20 transition-colors duration-300"
      style={{ perspective: 1200 }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at ${isReversed ? "30%" : "70%"} 50%, ${project.accent}22, transparent 70%)`,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        <div
          className={`order-1 ${
            isReversed
              ? "lg:order-2 lg:col-span-5 lg:pl-4"
              : "lg:order-1 lg:col-span-5 lg:pr-4"
          } flex flex-col items-start`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs font-mono font-bold tracking-widest"
              style={{ color: project.accent }}
            >
              {projectNumber} // {String(total).padStart(2, "0")}
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-xs font-mono tracking-widest uppercase text-[#888899]">
              {project.status}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-[2.3rem] font-bold text-white tracking-tight mb-2">
            {project.title}
          </h3>

          <div
            className="text-xs font-mono tracking-wider uppercase mb-4"
            style={{ color: project.accent }}
          >
            // {project.category}
          </div>

          <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed mb-6 max-w-md">
            {project.description}
          </p>

          <div className="mb-7 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#cbd5e1] font-mono group-hover:border-white/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="h-11 px-6 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 transition-all"
              >
                <span>Live Site</span>
                <span>↗</span>
              </a>
            )}

            {project.caseStudy && (
              <button
                type="button"
                onClick={onOpenCaseStudy}
                data-cursor="READ"
                className="h-11 px-5 rounded-full border border-white/20 hover:border-white/45 bg-white/[0.03] hover:bg-white/[0.08] text-white text-xs font-mono tracking-wider uppercase transition-all"
              >
                Case Study
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                className="h-11 px-4 rounded-full border border-white/10 hover:border-white/30 text-[#cbd5e1] hover:text-white text-xs font-mono tracking-wider transition-all inline-flex items-center gap-1.5"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </div>

        <div
          className={`order-2 ${
            isReversed ? "lg:order-1 lg:col-span-7" : "lg:order-2 lg:col-span-7"
          }`}
        >
          <div
            ref={windowRef}
            className={`relative w-full mx-auto rounded-2xl overflow-hidden bg-[#0a0a10] border border-white/10 shadow-2xl group-hover:border-white/25 transition-all duration-300 ${
              activeTab === "mobile"
                ? "max-w-[320px] aspect-[9/14]"
                : "aspect-[16/10]"
            }`}
            style={{
              transformStyle: "preserve-3d",
              transition:
                "transform 0.25s ease-out, border-color 0.3s ease, max-width 0.35s ease",
            }}
          >
            <div className="h-[40px] px-4 bg-[#111118] border-b border-white/[0.08] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>

              <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/5 text-[0.65rem] font-mono text-[#888899] truncate">
                <span className="text-white/30">🔒</span>
                <span className="truncate">
                  {project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("desktop")}
                  className={`px-2 py-0.5 rounded text-[0.6rem] font-mono transition-colors ${
                    activeTab === "desktop"
                      ? "bg-white/10 text-white"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  Web
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("mobile")}
                  className={`px-2 py-0.5 rounded text-[0.6rem] font-mono transition-colors ${
                    activeTab === "mobile"
                      ? "bg-white/10 text-white"
                      : "text-white/40 hover:text-white/70"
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
                data-cursor="PLAY"
                className="block h-[calc(100%-40px)] relative overflow-hidden bg-[#050508]"
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} live interface preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
              </a>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="h-[calc(100%-40px)] bg-[#07070c] overflow-hidden flex flex-col justify-between p-5 sm:p-7 relative"
              >
                <div
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-32 rounded-full blur-3xl pointer-events-none opacity-30 group-hover:opacity-55 transition-opacity"
                  style={{ backgroundColor: project.accent }}
                />

                <div className="flex justify-between items-center relative z-10 pb-3 border-b border-white/[0.06]">
                  <span className="text-xs font-mono font-bold tracking-wider text-white">
                    {project.title.toUpperCase()}
                  </span>
                  <span
                    className="text-[0.62rem] font-mono px-2 py-0.5 rounded border"
                    style={{
                      color: project.accent,
                      backgroundColor: `${project.accent}15`,
                      borderColor: `${project.accent}30`,
                    }}
                  >
                    CALM FINANCE
                  </span>
                </div>

                <div className="relative z-10 my-auto py-3">
                  <span className="text-[0.6rem] font-mono text-[#71717a] uppercase tracking-wider block">
                    SPLIT MODES · INTEGER MINOR UNITS
                  </span>
                  <div className="text-lg sm:text-2xl font-bold text-white tracking-tight mt-1">
                    Minimalist Expense Tracker &amp; Bill Splitter
                  </div>
                  <p className="text-xs text-[#94a3b8] mt-2 leading-relaxed max-w-sm">
                    Equal, exact, percentage, or custom shares with penny-perfect math calculated in paise/cents.
                  </p>

                  <div
                    className={`mt-5 grid gap-2.5 ${
                      activeTab === "mobile" ? "grid-cols-1" : "grid-cols-3"
                    }`}
                  >
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">
                        MATH
                      </span>
                      <div className="text-xs font-bold text-white mt-0.5">
                        Integer Units
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">
                        BACKEND
                      </span>
                      <div className="text-xs font-bold text-white mt-0.5">
                        Supabase
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">
                        UI
                      </span>
                      <div className="text-xs font-bold text-[#10b981] mt-0.5">
                        Calm Tech
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[0.68rem] font-mono text-[#71717a] pt-3 border-t border-white/[0.06] relative z-10">
                  <span className="group-hover:text-white transition-colors">
                    LAUNCH DEMO ↗
                  </span>
                  <span>NEXT.JS 16 · TS</span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
