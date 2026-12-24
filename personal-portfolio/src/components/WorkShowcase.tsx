"use client";

import Link from "next/link";
import { useState } from "react";
import { getPublishedProjects, SoftwareProject } from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import NomiSplitDemo from "@/components/interactions/NomiSplitDemo";
import TrashDashMiniDemo from "@/components/interactions/TrashDashMiniDemo";

export default function WorkShowcase() {
  const projects = getPublishedProjects();

  return (
    <section
      id="work"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="01 / Selected Projects"
          title="Small details, real problems."
          description="Software built to explore practical ideas — with optional interactive demos based on each project's real mechanics."
        />

        <div className="space-y-12">
          {projects.map((project, index) => (
            <FeaturedProjectBlock
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Subtle reference to separate creative website */}
        <div className="mt-12 pt-7 border-t border-[#111318]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4B5262]">
            Looking for commercial video editing and motion design? My creative work lives separately.
          </p>
          <a
            href={personalInfo.videoPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#0F5C4D] hover:underline underline-offset-4 shrink-0"
          >
            Explore Creative Portfolio ↗
          </a>
        </div>
      </Container>
    </section>
  );
}

function FeaturedProjectBlock({
  project,
  index,
}: {
  project: SoftwareProject;
  index: number;
}) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <article
      id={`project-${project.slug}`}
      className="bg-white border border-[#111318]/12 rounded-2xl overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Info + Interactive Demo Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-[0.7rem] font-mono mb-3">
              <span className="font-medium" style={{ color: project.accent }}>
                {String(index + 1).padStart(2, "0")} — {project.statusLabel}
              </span>
              <span className="text-[#6B7280]">{project.year}</span>
            </div>

            <h3 className="font-serif-display text-4xl sm:text-[2.75rem] text-[#111318] leading-[1.02]">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[#6B7280] mt-1.5 mb-4">
              {project.category}
            </p>

            <p className="text-sm sm:text-[0.98rem] text-[#4B5262] leading-relaxed mb-5">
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

            {/* Optional signature interaction */}
            {project.interactionType === "nomi-split" && <NomiSplitDemo />}
            {project.interactionType === "trashdash-bin" && (
              <TrashDashMiniDemo />
            )}
          </div>

          <div className="pt-5 border-t border-[#111318]/10 flex flex-wrap items-center gap-2.5">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Live Site</span>
                <span>↗</span>
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="h-10 px-5 rounded-md border border-[#111318]/20 hover:border-[#111318] text-[#111318] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Case Study</span>
              <span>→</span>
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3 text-xs font-mono text-[#525866] hover:text-[#0F5C4D] inline-flex items-center gap-1 ml-auto"
              >
                <span>Source Code</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Visual Preview Column */}
        <div className="lg:col-span-6 bg-[#EFECE4] border-t lg:border-t-0 lg:border-l border-[#111318]/10 p-6 sm:p-8 flex flex-col justify-center">
          <div
            className={`mx-auto rounded-lg overflow-hidden border border-[#111318]/15 bg-white shadow-sm transition-all duration-300 ${
              view === "mobile" ? "max-w-[260px]" : "w-full"
            }`}
          >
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
                  view === "mobile" ? "aspect-[9/15]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} authentic application screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </a>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col justify-between p-6 bg-[#FAFBF9] ${
                  view === "mobile" ? "aspect-[9/15]" : "aspect-[16/10]"
                }`}
              >
                <div className="flex items-center justify-between text-[0.65rem] font-mono">
                  <span className="font-semibold text-[#111318] tracking-wider">
                    NOMI FINANCE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#E8F2EF] text-[#0F5C4D]">
                    Integer Math
                  </span>
                </div>

                <div className="my-auto py-4">
                  <div className="font-serif-display text-2xl sm:text-3xl leading-tight text-[#111318]">
                    Expense tracking &amp; debt simplification.
                  </div>
                  <p className="text-xs text-[#4B5262] mt-2 leading-relaxed">
                    Equal, exact, percentage, or custom splits stored in integer minor units (paise/cents) backed by Supabase.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#111318]/10 flex items-center justify-between text-[0.65rem] font-mono text-[#6B7280]">
                  <span>Next.js 16 · React 19 · TS</span>
                  <span className="text-[#0F5C4D]">Launch ↗</span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
