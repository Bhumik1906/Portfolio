"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  softwareProjects,
  SoftwareProject,
  videoProjects,
  VideoProject,
} from "@/data/projects";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import CaseStudyModal from "@/components/CaseStudyModal";

type WorkFilter = "all" | "development" | "video";

const filterOptions: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "development", label: "Development" },
  { id: "video", label: "Video & Motion" },
];

export default function WorkShowcase({
  externalCaseStudySlug,
  onClearExternalCaseStudy,
}: {
  externalCaseStudySlug?: string | null;
  onClearExternalCaseStudy?: () => void;
}) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<SoftwareProject | null>(null);

  const visibleSoftware = softwareProjects.filter((p) => p.visible);
  const visibleVideos = videoProjects.filter((v) => v.visible);
  const displayedVideos =
    filter === "video" || showAllVideos
      ? visibleVideos
      : visibleVideos.filter((v) => v.featured);

  useEffect(() => {
    if (!externalCaseStudySlug) return;
    const found = visibleSoftware.find((p) => p.slug === externalCaseStudySlug);
    if (found) {
      setActiveCaseStudy(found);
    }
    onClearExternalCaseStudy?.();
  }, [externalCaseStudySlug, onClearExternalCaseStudy, visibleSoftware]);

  const handleNextVideo = () => {
    if (!activeVideo) return;
    const idx = visibleVideos.findIndex((p) => p.id === activeVideo.id);
    setActiveVideo(visibleVideos[(idx + 1) % visibleVideos.length]);
  };

  const handlePrevVideo = () => {
    if (!activeVideo) return;
    const idx = visibleVideos.findIndex((p) => p.id === activeVideo.id);
    setActiveVideo(
      visibleVideos[(idx - 1 + visibleVideos.length) % visibleVideos.length]
    );
  };

  return (
    <section
      id="work"
      className="section-padding relative border-t border-white/[0.06] overflow-hidden"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-18">
          <SectionHeader
            eyebrow="02 / SELECTED WORK"
            title="PROJECTS & MOTION"
            description="Software applications built for practical use alongside selected commercial video editing and motion graphics work."
            className="!mb-0"
          />

          {/* Multidisciplinary Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 self-start lg:self-end"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  data-cursor="FILTER"
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-colors ${
                    active ? "text-black font-semibold" : "text-[#94a3b8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white -z-10"
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Software Development Projects (Prioritized in All Work) */}
        {(filter === "all" || filter === "development") && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6c63ff]" />
              <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#a5b4fc]">
                Software Development
              </span>
              <span className="flex-1 h-[1px] bg-white/[0.06]" />
              <span className="text-xs font-mono text-[#64748b]">
                {String(visibleSoftware.length).padStart(2, "0")} Projects
              </span>
            </div>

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
          </div>
        )}

        {/* Curated Video & Motion Section */}
        {(filter === "all" || filter === "video") && (
          <div id="creative-work">
            <div className="flex items-center gap-3 mb-6 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#6ee7b7]">
                Video Editing &amp; Motion Graphics
              </span>
              <span className="flex-1 h-[1px] bg-white/[0.06]" />
              <span className="text-xs font-mono text-[#64748b]">
                {displayedVideos.length} / {visibleVideos.length} Shown
              </span>
            </div>

            <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {displayedVideos.map((project, index) => (
                <VideoProjectRow
                  key={project.id}
                  project={project}
                  index={index}
                  total={visibleVideos.length}
                  onClick={() => setActiveVideo(project)}
                />
              ))}
            </div>

            {filter === "all" && visibleVideos.length > displayedVideos.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllVideos(true)}
                  data-cursor="MORE"
                  className="h-12 px-8 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-white/35 text-white text-xs font-mono tracking-[0.14em] uppercase transition-all inline-flex items-center gap-2.5"
                >
                  <span>View All Creative Work ({visibleVideos.length})</span>
                  <span>↓</span>
                </button>
              </div>
            )}

            {filter === "all" && showAllVideos && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllVideos(false)}
                  className="text-xs font-mono tracking-[0.14em] uppercase text-[#8a8a99] hover:text-white transition-colors"
                >
                  Show Featured Reels Only ↑
                </button>
              </div>
            )}
          </div>
        )}
      </Container>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoLightbox
            project={activeVideo}
            onClose={() => setActiveVideo(null)}
            onNext={handleNextVideo}
            onPrev={handlePrevVideo}
          />
        )}
      </AnimatePresence>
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
      windowRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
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
      {/* Subtle Ambient Glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at ${isReversed ? "30%" : "70%"} 50%, ${project.accent}22, transparent 70%)`,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        {/* Info Column */}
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

        {/* Browser Mockup Preview */}
        <div
          className={`order-2 ${
            isReversed ? "lg:order-1 lg:col-span-7" : "lg:order-2 lg:col-span-7"
          }`}
        >
          <div
            ref={windowRef}
            className={`relative w-full mx-auto rounded-2xl overflow-hidden bg-[#0a0a10] border border-white/10 shadow-2xl group-hover:border-white/25 transition-all duration-300 ${
              activeTab === "mobile" ? "max-w-[320px] aspect-[9/14]" : "aspect-[16/10]"
            }`}
            style={{
              transformStyle: "preserve-3d",
              transition: "transform 0.25s ease-out, border-color 0.3s ease, max-width 0.35s ease",
            }}
          >
            {/* Browser Chrome */}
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

            {/* Viewport Content */}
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

                  <div className={`mt-5 grid gap-2.5 ${activeTab === "mobile" ? "grid-cols-1" : "grid-cols-3"}`}>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">MATH</span>
                      <div className="text-xs font-bold text-white mt-0.5">Integer Units</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">BACKEND</span>
                      <div className="text-xs font-bold text-white mt-0.5">Supabase</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                      <span className="text-[0.58rem] font-mono text-[#71717a]">UI</span>
                      <div className="text-xs font-bold text-[#10b981] mt-0.5">Calm Tech</div>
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

function VideoProjectRow({
  project,
  index,
  total,
  onClick,
}: {
  project: VideoProject;
  index: number;
  total: number;
  onClick: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isReversed = index % 2 === 1;
  const accents = ["#6c63ff", "#ec4899", "#f59e0b", "#38bdf8", "#10b981"];
  const accent = accents[index % accents.length];

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) playPromise.catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor="PLAY"
      className="group relative py-12 sm:py-16 cursor-pointer transition-colors duration-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        <div
          className={`order-1 ${
            isReversed
              ? "lg:order-2 lg:col-span-5 lg:pl-4"
              : "lg:order-1 lg:col-span-5 lg:pr-4"
          } flex flex-col items-start`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-mono font-bold tracking-widest" style={{ color: accent }}>
              {String(index + 1).padStart(2, "0")} // {String(total).padStart(2, "0")}
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-xs font-mono tracking-widest uppercase text-[#888899]">
              {project.category}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
            {project.title}
          </h3>

          <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed mb-5 max-w-md">
            {project.description}
          </p>

          <div className="mb-5 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#cbd5e1] font-mono"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#cbd5e1] group-hover:text-white transition-colors">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            <span>PLAY VIDEO</span>
            <span className="group-hover:translate-x-1.5 transition-transform">→</span>
          </div>
        </div>

        <div
          className={`order-2 ${
            isReversed ? "lg:order-1 lg:col-span-7" : "lg:order-2 lg:col-span-7"
          }`}
        >
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/10 group-hover:border-white/30 transition-all duration-300 shadow-2xl">
            <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7 bg-gradient-to-br from-[#12121c] via-[#09090f] to-[#040408] z-0">
              <div className="flex justify-between items-center text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white/80 font-bold tracking-wider">REC</span>
                  <span className="text-white/40">|</span>
                  <span className="text-[#a0a0b0] tracking-widest">{project.tag}</span>
                </div>
                <span className="text-[#888899]">{project.year}</span>
              </div>

              <div className="flex items-center justify-center my-auto">
                <div className="w-16 h-16 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              <div className="flex justify-between items-center text-[0.65rem] font-mono text-[#777788] pt-2 border-t border-white/[0.05]">
                <span>HOVER TO PREVIEW · CLICK TO PLAY</span>
                <span className="px-2 py-0.5 rounded bg-black/60 text-[#cbd5e1] border border-white/10">
                  {project.duration}
                </span>
              </div>
            </div>

            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.thumbnail || undefined}
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoLightbox({
  project,
  onClose,
  onNext,
  onPrev,
}: {
  project: VideoProject;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="lightbox-overlay p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1100px] bg-[#0c0c10] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#08080c]">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#818cf8] font-mono font-semibold block">
              {project.category}
            </span>
            <h4 className="text-lg font-bold text-white">{project.title}</h4>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onPrev}
              className="py-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors text-xs font-mono px-3 border border-white/10"
            >
              PREV
            </button>
            <button
              type="button"
              onClick={onNext}
              className="py-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors text-xs font-mono px-3 border border-white/10"
            >
              NEXT
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="w-8 h-8 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white flex items-center justify-center transition-colors ml-1"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          <video
            src={project.videoUrl}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video.
          </video>
        </div>

        <div className="p-6 bg-[#09090c] border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-sm text-[#cbd5e1] max-w-2xl leading-relaxed">
            {project.description}
          </p>
          <span className="text-xs font-mono text-[#666677] shrink-0">
            {project.duration} · {project.year}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
