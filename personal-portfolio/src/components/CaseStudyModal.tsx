"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SoftwareProject } from "@/data/projects";

export default function CaseStudyModal({
  project,
  onClose,
}: {
  project: SoftwareProject | null;
  onClose: () => void;
}) {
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
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-[#111318]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl bg-[#F7F5F0] border border-[#111318]/15 shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[#F7F5F0] border-b border-[#111318]/12">
              <div>
                <div className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#0F5C4D]">
                  {project.status} · {project.year}
                </div>
                <h3
                  id="case-study-title"
                  className="font-serif-display text-3xl text-[#111318] leading-tight mt-0.5"
                >
                  {project.title}
                </h3>
                <p className="text-xs text-[#4B5262]">{project.category}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-9 h-9 rounded-md border border-[#111318]/20 text-[#111318] hover:bg-[#111318] hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="px-6 sm:px-8 py-7 space-y-7">
              {project.previewImage && (
                <div className="rounded-lg overflow-hidden border border-[#111318]/12 bg-white">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    className="w-full h-auto max-h-[360px] object-cover object-top"
                  />
                </div>
              )}

              <div>
                <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-2">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                  {cs.overview}
                </p>
              </div>

              {(cs.problemStatement || cs.targetAudience) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#111318]/10">
                  {cs.problemStatement && (
                    <div>
                      <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-1.5">
                        Problem Statement
                      </h4>
                      <p className="text-sm text-[#4B5262] leading-relaxed">
                        {cs.problemStatement}
                      </p>
                    </div>
                  )}
                  {cs.targetAudience && (
                    <div>
                      <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-1.5">
                        Target Audience
                      </h4>
                      <p className="text-sm text-[#4B5262] leading-relaxed">
                        {cs.targetAudience}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {cs.keyFeatures && cs.keyFeatures.length > 0 && (
                <div className="pt-5 border-t border-[#111318]/10">
                  <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-2.5">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-sm text-[#374151]">
                    {cs.keyFeatures.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#0F5C4D] mt-0.5">—</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-5 border-t border-[#111318]/10">
                <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-white border border-[#111318]/12 text-[#111318]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {((cs.keyLearnings && cs.keyLearnings.length > 0) ||
                (cs.futureImprovements && cs.futureImprovements.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#111318]/10">
                  {cs.keyLearnings && (
                    <div>
                      <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-1.5">
                        Key Learnings
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#4B5262]">
                        {cs.keyLearnings.map((l, i) => (
                          <li key={i}>· {l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {cs.futureImprovements && (
                    <div>
                      <h4 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-1.5">
                        Future Improvements
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#4B5262]">
                        {cs.futureImprovements.map((f, i) => (
                          <li key={i}>· {f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-5 border-t border-[#111318]/12 flex flex-wrap gap-3">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 rounded-md bg-[#111318] hover:bg-[#0F5C4D] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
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
                    className="h-10 px-5 rounded-md bg-white border border-[#111318]/20 hover:border-[#111318] text-[#111318] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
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
