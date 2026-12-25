"use client";

import Link from "next/link";
import { useState } from "react";
import { getPublishedProjects, SoftwareProject } from "@/data/projects";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import NomiSplitDemo from "@/components/interactions/NomiSplitDemo";
import TrashDashMiniDemo from "@/components/interactions/TrashDashMiniDemo";
import TiltCard from "@/components/effects/TiltCard";
import { MotionReveal } from "@/components/effects/MotionReveal";

export default function WorkShowcase() {
  const projects = getPublishedProjects();

  return (
    <section
      id="work"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <MotionReveal>
          <SectionHeader
            eyebrow="01 / Selected Projects"
            title="Small details, real problems."
            description="Software built to explore practical ideas — with optional interactive demos based on each project's real mechanics."
          />
        </MotionReveal>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.08}>
              <FeaturedProjectBlock project={project} index={index} />
            </MotionReveal>
          ))}
        </div>

        {/* Subtle reference to separate creative website */}
        <MotionReveal delay={0.1}>
          <div className="mt-14 pt-8 border-t border-[#F4F1EA]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#9BA3AF]">
              Looking for commercial video editing and motion design? My creative work lives separately.
            </p>
            <a
              href={personalInfo.videoPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#E2B86B] hover:underline underline-offset-4 shrink-0"
            >
              Explore Creative Portfolio ↗
            </a>
          </div>
        </MotionReveal>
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
    <TiltCard
      intensity={3}
      className="rounded-2xl bg-[#0E1015] border border-[#F4F1EA]/12 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
    >
      <article id={`project-${project.slug}`} className="grid grid-cols-1 lg:grid-cols-12">
        {/* Info + Interactive Demo Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-[0.7rem] font-mono mb-3">
              <span className="font-medium text-[#E2B86B]">
                {String(index + 1).padStart(2, "0")} — {project.statusLabel}
              </span>
              <span className="text-[#6B7280]">{project.year}</span>
            </div>

            <h3 className="font-serif-display text-4xl sm:text-[3rem] text-[#F4F1EA] leading-[1.0]">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[#9BA3AF] mt-1.5 mb-4">
              {project.category}
            </p>

            <p className="text-sm sm:text-[0.98rem] text-[#CBD5E1]/85 leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-[#F4F1EA]/[0.05] border border-[#F4F1EA]/10 text-[#F4F1EA]/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.interactionType === "nomi-split" && <NomiSplitDemo />}
            {project.interactionType === "trashdash-bin" && (
              <TrashDashMiniDemo />
            )}
          </div>

          <div className="pt-5 border-t border-[#F4F1EA]/10 flex flex-wrap items-center gap-2.5">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-full bg-[#E2B86B] hover:bg-[#F4F1EA] text-[#07080A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Live Site</span>
                <span>↗</span>
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="h-10 px-5 rounded-full border border-[#F4F1EA]/20 hover:border-[#E2B86B] text-[#F4F1EA] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Case Study</span>
              <span>→</span>
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3 text-xs font-mono text-[#9BA3AF] hover:text-[#E2B86B] inline-flex items-center gap-1 ml-auto"
              >
                <span>Source Code</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </div>

        {/* Visual Preview Column */}
        <div className="lg:col-span-6 bg-[#141720] border-t lg:border-t-0 lg:border-l border-[#F4F1EA]/10 p-6 sm:p-8 flex flex-col justify-center">
          <div
            className={`mx-auto rounded-lg overflow-hidden border border-[#F4F1EA]/15 bg-[#07080A] shadow-2xl transition-all duration-300 ${
              view === "mobile" ? "max-w-[260px]" : "w-full"
            }`}
          >
            <div className="h-8 px-3 bg-[#0E1015] border-b border-[#F4F1EA]/10 flex items-center justify-between gap-2 text-[0.62rem] font-mono text-[#9BA3AF]">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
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
                      ? "bg-[#E2B86B] text-[#07080A] font-semibold"
                      : "text-[#9BA3AF] hover:text-[#F4F1EA]"
                  }`}
                >
                  Web
                </button>
                <button
                  type="button"
                  onClick={() => setView("mobile")}
                  className={`px-1.5 py-0.5 rounded ${
                    view === "mobile"
                      ? "bg-[#E2B86B] text-[#07080A] font-semibold"
                      : "text-[#9BA3AF] hover:text-[#F4F1EA]"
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
                className={`block overflow-hidden bg-[#07080A] ${
                  view === "mobile" ? "aspect-[9/15]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} authentic application screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                />
              </a>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col justify-between p-6 bg-gradient-to-br from-[#141720] via-[#0B0D12] to-[#07080A] ${
                  view === "mobile" ? "aspect-[9/15]" : "aspect-[16/10]"
                }`}
              >
                <div className="flex items-center justify-between text-[0.65rem] font-mono">
                  <span className="font-semibold text-[#F4F1EA] tracking-wider">
                    NOMI FINANCE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#E2B86B]/15 text-[#E2B86B] border border-[#E2B86B]/30">
                    Integer Math
                  </span>
                </div>

                <div className="my-auto py-4">
                  <div className="font-serif-display text-2xl sm:text-3xl leading-tight text-[#F4F1EA]">
                    Expense tracking &amp; debt simplification.
                  </div>
                  <p className="text-xs text-[#9BA3AF] mt-2 leading-relaxed">
                    Equal, exact, percentage, or custom splits stored in integer minor units (paise/cents) backed by Supabase.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F4F1EA]/10 flex items-center justify-between text-[0.65rem] font-mono text-[#9BA3AF]">
                  <span>Next.js 16 · React 19 · TS</span>
                  <span className="text-[#E2B86B]">Launch ↗</span>
                </div>
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
