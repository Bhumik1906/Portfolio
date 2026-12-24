"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VideoProject, videoProjects } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const projectThemes = [
  { accent: "#6c63ff", glow: "rgba(108, 99, 255, 0.18)", label: "STARTUP // REEL" },
  { accent: "#ec4899", glow: "rgba(236, 72, 153, 0.18)", label: "BRAND // COLLAB" },
  { accent: "#f59e0b", glow: "rgba(245, 158, 11, 0.18)", label: "MOTION // OPENER" },
  { accent: "#38bdf8", glow: "rgba(56, 189, 248, 0.18)", label: "CINEMATIC // VFX" },
  { accent: "#10b981", glow: "rgba(16, 185, 129, 0.18)", label: "GRAPHICS // REEL" },
];

export default function VideoSection() {
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);

  const handleNext = () => {
    if (!activeProject) return;
    const currentIndex = videoProjects.findIndex((p) => p.id === activeProject.id);
    const nextIndex = (currentIndex + 1) % videoProjects.length;
    setActiveProject(videoProjects[nextIndex]);
  };

  const handlePrev = () => {
    if (!activeProject) return;
    const currentIndex = videoProjects.findIndex((p) => p.id === activeProject.id);
    const prevIndex = (currentIndex - 1 + videoProjects.length) % videoProjects.length;
    setActiveProject(videoProjects[prevIndex]);
  };

  return (
    <section id="work" className="section-padding relative border-t border-white/[0.06] overflow-hidden">
      <Container>
        {/* Standardized Section Header */}
        <SectionHeader
          eyebrow="01 / SHOWCASE"
          title="VIDEO / MOTION"
          description="Selected commercial edits, pacing experiments, color grades, and cinematic visual narratives engineered for maximum audience impact."
        />

        {/* Alternating Project Rows with Identical Grid & Dividers */}
        <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {videoProjects.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, "0");
            const theme = projectThemes[index % projectThemes.length];
            return (
              <VideoProjectRow
                key={project.id}
                project={project}
                number={projectNumber}
                total={String(videoProjects.length).padStart(2, "0")}
                index={index}
                theme={theme}
                onClick={() => setActiveProject(project)}
              />
            );
          })}
        </div>
      </Container>

      {/* Cinematic Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <VideoLightbox
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function VideoProjectRow({
  project,
  number,
  total,
  index,
  theme,
  onClick,
}: {
  project: VideoProject;
  number: string;
  total: string;
  index: number;
  theme: { accent: string; glow: string; label: string };
  onClick: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isReversed = index % 2 === 1;

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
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
      className="group relative py-14 sm:py-20 cursor-pointer transition-colors duration-300"
    >
      {/* Dynamic Ambient Glow behind the row that responds to hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at ${isReversed ? "30%" : "70%"} 50%, ${theme.glow}, transparent 70%)`,
        }}
      />

      {/* Strict 12-Column Grid with Alternating Left/Right Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        {/* Project Information (5 cols) - Alternates between Left and Right on Desktop */}
        <div
          className={`order-1 ${
            isReversed
              ? "lg:order-2 lg:col-span-5 lg:pl-4"
              : "lg:order-1 lg:col-span-5 lg:pr-4"
          } flex flex-col items-start justify-center`}
        >
          {/* Metadata Row */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs font-mono font-bold tracking-widest"
              style={{ color: theme.accent }}
            >
              {number} // {total}
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-xs font-mono tracking-widest uppercase text-[#888899]">
              {project.category}
            </span>
          </div>

          {/* Project Title with Color Shift on Row Hover */}
          <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-white tracking-tight group-hover:text-white transition-colors duration-200 mb-3">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed mb-5 font-normal max-w-md">
            {project.description}
          </p>

          {/* Specialty / Tool Tags */}
          {project.tools && project.tools.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#cbd5e1] font-mono group-hover:border-white/20 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {/* Action Trigger */}
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#cbd5e1] group-hover:text-white transition-all">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accent }} />
            <span>PLAY VIDEO</span>
            <span className="text-sm group-hover:translate-x-2 transition-transform duration-200">
              →
            </span>
          </div>
        </div>

        {/* Video Preview Frame (7 cols) - Alternates between Right and Left on Desktop */}
        <div
          className={`order-2 ${
            isReversed ? "lg:order-1 lg:col-span-7" : "lg:order-2 lg:col-span-7"
          }`}
        >
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/10 group-hover:border-white/30 transition-all duration-300 shadow-2xl group-hover:shadow-[0_20px_50px_-10px_rgba(108,99,255,0.25)]">
            {/* Viewfinder Crosshair Accents on all 4 corners */}
            <div className="absolute top-3 left-3 text-[10px] font-mono text-white/30 pointer-events-none z-20">
              ┌
            </div>
            <div className="absolute top-3 right-3 text-[10px] font-mono text-white/30 pointer-events-none z-20">
              ┐
            </div>
            <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white/30 pointer-events-none z-20">
              └
            </div>
            <div className="absolute bottom-3 right-3 text-[10px] font-mono text-white/30 pointer-events-none z-20">
              ┘
            </div>

            {/* Poster / Idle State Frame with Director HUD */}
            <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7 bg-gradient-to-br from-[#12121c] via-[#09090f] to-[#040408] z-0">
              {/* HUD Header */}
              <div className="flex justify-between items-center text-xs font-mono relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-white/80 font-bold tracking-wider">REC</span>
                  <span className="text-white/40">|</span>
                  <span className="text-[#a0a0b0] tracking-widest">{theme.label}</span>
                </div>

                {/* Live Audio Equalizer Waveform Bars */}
                <div className="flex items-center gap-3">
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 bg-[#818cf8] rounded-full h-1.5 animate-[pulse_0.9s_ease-in-out_infinite]" />
                    <span className="w-0.5 bg-[#818cf8] rounded-full h-3 animate-[pulse_1.3s_ease-in-out_infinite]" />
                    <span className="w-0.5 bg-[#818cf8] rounded-full h-2 animate-[pulse_0.7s_ease-in-out_infinite]" />
                    <span className="w-0.5 bg-[#818cf8] rounded-full h-3.5 animate-[pulse_1.1s_ease-in-out_infinite]" />
                    <span className="w-0.5 bg-[#818cf8] rounded-full h-2 animate-[pulse_0.8s_ease-in-out_infinite]" />
                  </div>
                  <span className="text-[#888899]">00:0{index + 1}:24:18</span>
                </div>
              </div>

              {/* Centered Glowing Magnetic Play Glyph */}
              <div className="flex items-center justify-center my-auto relative z-10">
                <div className="w-16 h-16 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/40 transition-all duration-300 shadow-xl">
                  <svg
                    className="w-6 h-6 text-white ml-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* HUD Footer */}
              <div className="flex justify-between items-center text-[0.65rem] font-mono text-[#777788] relative z-10 pt-2 border-t border-white/[0.05]">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[#a0a0b0]">
                    2.39:1 CINEMASCOPE
                  </span>
                  <span className="hidden sm:inline text-white/30">//</span>
                  <span className="hidden sm:inline text-[#888899]">EXPAND PLAYER</span>
                </div>

                <div className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-xs font-mono text-[#cbd5e1] border border-white/10">
                  {project.duration || "2:30"}
                </div>
              </div>
            </div>

            {/* Video preview playback on hover */}
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.thumbnail || undefined}
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover z-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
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
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="lightbox-overlay p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1100px] bg-[#0c0c10] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#08080c]">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#818cf8] font-mono font-semibold block">
              {project.category}
            </span>
            <h4 className="text-lg font-bold text-white">{project.title}</h4>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onPrev}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors text-xs font-mono px-3 border border-white/10"
            >
              PREV
            </button>
            <button
              onClick={onNext}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors text-xs font-mono px-3 border border-white/10"
            >
              NEXT
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white flex items-center justify-center transition-colors ml-2"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Video Player Display */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          <video
            src={project.videoUrl}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="w-full h-full object-contain"
            poster={project.thumbnail || undefined}
          >
            Your browser does not support HTML5 video.
          </video>
        </div>

        {/* Bottom Info */}
        <div className="p-6 bg-[#09090c] border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-sm text-[#cbd5e1] max-w-xl leading-relaxed font-normal">
            {project.description}
          </p>
          <div className="text-xs font-mono text-[#666677] shrink-0">
            PROJ: {project.id.toUpperCase()}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
