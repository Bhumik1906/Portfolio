"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AchievementsSection() {
  const [openId, setOpenId] = useState<string | null>(achievements[0].id);
  const [showAllCreds, setShowAllCreds] = useState(false);

  const visibleCreds = showAllCreds
    ? certifications
    : certifications.slice(0, 2);

  return (
    <section
      id="achievements"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="06 / Achievements & Credentials"
          title="Hackathons & Certifications"
          description="Competitive qualifiers, rapid prototyping events, and selected technical credentials."
        />

        {/* Hackathons */}
        <div className="bg-white border border-[#111318]/12 rounded-xl divide-y divide-[#111318]/10 overflow-hidden mb-10">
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
                    <span className="text-xs font-mono text-[#0F5C4D] mt-1 sm:mt-0 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif-display text-2xl text-[#111318] group-hover:text-[#0F5C4D] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6B7280] mt-1">
                        {item.organiser && <span>{item.organiser}</span>}
                        {item.organiser && <span>·</span>}
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                    <span className="text-[0.68rem] font-mono px-2.5 py-1 rounded bg-[#E8F2EF] text-[#0F5C4D] font-medium">
                      {item.badge}
                    </span>
                    <span
                      className={`text-lg text-[#6B7280] transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#111318]" : ""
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
                        <p className="text-sm sm:text-base text-[#111318] leading-relaxed">
                          {item.summary}
                        </p>
                        <p className="text-sm text-[#4B5262] leading-relaxed">
                          {item.details}
                        </p>
                        {item.linkedProjectSlug && (
                          <Link
                            href={`/projects/${item.linkedProjectSlug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4 pt-1 font-medium"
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

        {/* Compact Certifications */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#525866]">
              Selected Certifications &amp; Workshops
            </h3>
            {certifications.length > 2 && (
              <button
                type="button"
                onClick={() => setShowAllCreds((v) => !v)}
                className="text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4"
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
                className="p-5 rounded-xl bg-white border border-[#111318]/12 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[0.65rem] font-mono uppercase tracking-[0.12em] mb-2">
                    <span className="text-[#0F5C4D] font-medium">
                      {cert.type}
                    </span>
                    <span className="text-[#6B7280]">{cert.date}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#111318] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#4B5262] mt-1">{cert.issuer}</p>
                </div>

                {cert.verifyUrl && (
                  <div className="pt-2.5 border-t border-[#111318]/10 flex items-center justify-between text-[0.68rem] font-mono">
                    <span className="text-[#6B7280]">
                      ID: {cert.credentialId}
                    </span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F5C4D] hover:underline underline-offset-4 font-medium"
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
