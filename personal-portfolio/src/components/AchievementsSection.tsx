"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/effects/MotionReveal";

export default function AchievementsSection() {
  const [openId, setOpenId] = useState<string | null>(achievements[0].id);
  const [showAllCreds, setShowAllCreds] = useState(false);

  const visibleCreds = showAllCreds
    ? certifications
    : certifications.slice(0, 2);

  return (
    <section
      id="achievements"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <MotionReveal>
          <SectionHeader
            eyebrow="06 / Achievements & Credentials"
            title="Hackathons & Certifications"
            description="Competitive qualifiers, rapid prototyping events, and selected technical credentials."
          />
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <div className="bg-[#0E1015] border border-[#F4F1EA]/12 rounded-2xl divide-y divide-[#F4F1EA]/10 overflow-hidden mb-10">
            {achievements.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} id={item.id} className="px-6 sm:px-8 py-6">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <span className="text-xs font-mono text-[#E2B86B] mt-1 sm:mt-0 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-serif-display text-2xl text-[#F4F1EA] group-hover:text-[#E2B86B] transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9BA3AF] mt-1">
                          {item.organiser && <span>{item.organiser}</span>}
                          {item.organiser && <span>·</span>}
                          <span>{item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                      <span className="text-[0.68rem] font-mono px-2.5 py-1 rounded-full bg-[#E2B86B]/15 text-[#E2B86B] border border-[#E2B86B]/30 font-medium">
                        {item.badge}
                      </span>
                      <span
                        className={`text-lg text-[#9BA3AF] transition-transform duration-200 ${
                          isOpen ? "rotate-45 text-[#E2B86B]" : ""
                        }`}
                      >
                        +
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-8 sm:pl-9 max-w-2xl space-y-2.5">
                          <p className="text-sm sm:text-base text-[#F4F1EA] leading-relaxed">
                            {item.summary}
                          </p>
                          <p className="text-sm text-[#9BA3AF] leading-relaxed">
                            {item.details}
                          </p>
                          {item.linkedProjectSlug && (
                            <Link
                              href={`/projects/${item.linkedProjectSlug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E2B86B] hover:underline underline-offset-4 pt-1 font-medium"
                            >
                              <span>{item.linkedLabel || "View Project"}</span>
                              <span>→</span>
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </MotionReveal>

        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#9BA3AF]">
              Selected Certifications &amp; Workshops
            </h3>
            {certifications.length > 2 && (
              <button
                type="button"
                onClick={() => setShowAllCreds((v) => !v)}
                className="text-xs font-mono text-[#E2B86B] hover:underline underline-offset-4"
              >
                {showAllCreds
                  ? "Show fewer"
                  : `View all credentials (${certifications.length})`}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleCreds.map((cert) => (
              <article
                key={cert.id}
                id={cert.id}
                className="p-5 rounded-xl bg-[#0E1015] border border-[#F4F1EA]/12 hover:border-[#E2B86B]/35 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[0.65rem] font-mono uppercase tracking-[0.12em] mb-2">
                    <span className="text-[#E2B86B] font-medium">
                      {cert.type}
                    </span>
                    <span className="text-[#6B7280]">{cert.date}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#F4F1EA] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#9BA3AF] mt-1">{cert.issuer}</p>
                </div>

                {cert.verifyUrl && (
                  <div className="pt-2.5 border-t border-[#F4F1EA]/10 flex items-center justify-between text-[0.68rem] font-mono">
                    <span className="text-[#6B7280]">
                      ID: {cert.credentialId}
                    </span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E2B86B] hover:underline underline-offset-4 font-medium"
                    >
                      Verify ↗
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
