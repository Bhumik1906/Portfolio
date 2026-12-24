"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SoftwareProject } from "@/data/projects";

interface CaseStudyModalProps {
  project: SoftwareProject | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const cs = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && cs && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0a0a0f] border border-white/15 shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10">
              <div>
                <div className="flex items-center gap-2.5 text-[0.68rem] font-mono uppercase tracking-[0.2em]">
                  <span style={{ color: project.accent }}>{project.status}</span>
                  <span className="text-white/20">·</span>
                  <span className="text-[#8a8a99]">{project.year}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1"
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94a3b8] mt-0.5">
                  {project.category}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-9 h-9 shrink-0 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-7 space-y-8">
              {/* Optional screenshot */}
              {project.previewImage && (
                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#050508]">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} application preview`}
                    className="w-full h-auto max-h-[380px] object-cover object-top"
                  />
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                  {cs.overview}
                </p>
              </div>

              {/* Problem & Audience */}
              {(cs.problemStatement || cs.targetAudience) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                  {cs.problemStatement && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Problem Statement
                      </h4>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">
                        {cs.problemStatement}
                      </p>
                    </div>
                  )}
                  {cs.targetAudience && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Target Audience
                      </h4>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">
                        {cs.targetAudience}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Contribution & Approach */}
              {(cs.contribution || cs.developmentApproach) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                  {cs.contribution && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        My Contribution
                      </h4>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">
                        {cs.contribution}
                      </p>
                    </div>
                  )}
                  {cs.developmentApproach && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Development Approach
                      </h4>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">
                        {cs.developmentApproach}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Tech Stack */}
              <div className="pt-6 border-t border-white/[0.08]">
                <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-[#e2e8f0] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              {cs.keyFeatures && cs.keyFeatures.length > 0 && (
                <div className="pt-6 border-t border-white/[0.08]">
                  <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
                    {cs.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: project.accent }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Challenges & Solutions */}
              {((cs.technicalChallenges && cs.technicalChallenges.length > 0) ||
                (cs.solutionsImplemented && cs.solutionsImplemented.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                  {cs.technicalChallenges && cs.technicalChallenges.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Technical Challenges
                      </h4>
                      <ul className="space-y-2 text-sm text-[#94a3b8]">
                        {cs.technicalChallenges.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {cs.solutionsImplemented && cs.solutionsImplemented.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Solutions Implemented
                      </h4>
                      <ul className="space-y-2 text-sm text-[#94a3b8]">
                        {cs.solutionsImplemented.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Learnings & Future */}
              {((cs.keyLearnings && cs.keyLearnings.length > 0) ||
                (cs.futureImprovements && cs.futureImprovements.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                  {cs.keyLearnings && cs.keyLearnings.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Key Learnings
                      </h4>
                      <ul className="space-y-2 text-sm text-[#94a3b8]">
                        {cs.keyLearnings.map((l, i) => (
                          <li key={i}>· {l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {cs.futureImprovements && cs.futureImprovements.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#818cf8] mb-2">
                        Future Improvements
                      </h4>
                      <ul className="space-y-2 text-sm text-[#94a3b8]">
                        {cs.futureImprovements.map((f, i) => (
                          <li key={i}>· {f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Action Links */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-6 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 transition-colors"
                  >
                    <span>Open Live Website</span>
                    <span>↗</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-6 rounded-full border border-white/20 text-white font-mono text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:border-white/50 hover:bg-white/[0.05] transition-colors"
                  >
                    <span>Source Code</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
