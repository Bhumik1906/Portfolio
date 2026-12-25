"use client";

import { useState } from "react";
import { experiences } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(experiences[0].id);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-b border-[var(--line)]"
    >
      <Container className="max-w-[1280px]">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3">
              02 / Career Journey
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--ink)]">
              Experience
            </h2>
          </div>
          <p className="text-sm md:text-base text-[var(--ink-secondary)] max-w-md">
            Automation internship, student leadership, independent client delivery, and community service.
          </p>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {experiences.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} id={item.id} className="py-7">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? "CLOSE" : "MORE"}
                  className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-baseline group"
                >
                  <div className="lg:col-span-3 font-mono-tech text-xs text-[var(--ink-muted)]">
                    <div>{item.duration || "Ongoing"}</div>
                    <div className="mt-0.5 text-[var(--accent)] uppercase tracking-[0.1em]">
                      {item.type}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                      {item.organisation} · {item.location}
                    </p>
                  </div>

                  <div className="lg:col-span-1 text-right hidden lg:block text-xl text-[var(--ink-muted)]">
                    <span className={`inline-block transition-transform duration-200 ${isOpen ? "rotate-45 text-[var(--accent)]" : ""}`}>
                      +
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-5 lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="hidden lg:block lg:col-span-3" />
                    <div className="lg:col-span-8 space-y-4">
                      <p className="text-sm sm:text-[0.98rem] text-[var(--ink-secondary)] leading-relaxed">
                        {item.description}
                      </p>

                      {item.contributions.length > 0 && (
                        <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)]">
                          {item.contributions.map((point, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="text-[var(--accent)] mt-0.5">—</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[0.7rem] font-mono-tech px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] text-[var(--ink-secondary)]"
                          >
                            {tool}
                          </span>
                        ))}

                        {item.id === "exp-freelance" && (
                          <a
                            href={personalInfo.videoPortfolioUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono-tech text-[var(--accent)] hover:underline ml-2"
                          >
                            Separate creative portfolio ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
