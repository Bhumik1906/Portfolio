import { experiences } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { TornEdgeDivider } from "@/components/sketchbook/Illustrations";

export default function ExperienceSection() {
  const lead = experiences.find((e) => e.id === "exp-tecnoprism");
  const rest = experiences.filter((e) => e.id !== "exp-tecnoprism");

  return (
    <section
      id="experience"
      className="relative bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Torn edge turning back from pale grey Selected Work into near-black */}
      <TornEdgeDivider fill="#080808" bg="#DCDDE5" id="exp-torn-top" />

      <div className="max-w-[1440px] mx-auto gutter py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)] mb-3">
            Chapter 02 · Experience
          </p>
          <h2 className="font-display font-normal text-[clamp(2.2rem,3.9vw,3.2rem)] leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
            Training, roles &amp; client work
          </h2>
          <p className="mt-4 font-hand text-xl text-[var(--violet-text)] -rotate-2">
            chronological notebook
          </p>
        </div>

        {/* Scroll-drawn chronological timeline */}
        <div className="lg:col-span-8 relative pl-7 sm:pl-9">
          {/* Background guide rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 top-2 bottom-2 w-px bg-[var(--line)]"
          />
          {/* Live violet ink line drawing downward with scroll */}
          <div
            aria-hidden="true"
            className="scroll-exp-line absolute left-2 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--violet)]"
          />

          {lead && (
            <article
              id={lead.id}
              className="relative pb-10 mb-2 border-b border-[var(--line)]"
            >
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-2.5 w-3 h-3 rounded-full bg-[var(--violet)] ring-4 ring-[var(--bg)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                  {lead.organisation}
                </h3>
                <span className="px-2 py-0.5 bg-[var(--violet-soft)] border border-[var(--violet)]/40 font-mono-tech text-[0.7rem] text-[var(--violet-text)]">
                  {lead.duration}
                </span>
              </div>

              <p className="font-mono-tech text-xs text-[var(--violet-text)] mb-3">
                {lead.role} · {lead.location}
              </p>

              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-[60ch]">
                I identified repetitive steps in business workflows and built bots with Automation Anywhere during my training at Tecnoprism.
              </p>
            </article>
          )}

          <div className="divide-y divide-[var(--line)]">
            {rest.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="relative py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[31px] top-8 w-2 h-2 rounded-full bg-[var(--line-strong)] ring-4 ring-[var(--bg)]"
                />

                <div className="max-w-[56ch]">
                  <h3 className="text-base sm:text-[1.05rem] font-medium text-[var(--ink)]">
                    {item.role} —{" "}
                    <span className="font-normal text-[var(--ink-secondary)]">
                      {item.organisation}
                    </span>
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.id === "exp-freelance"
                      ? "Video editing and design projects delivered independently for 50+ creator and brand clients — managing briefs, revisions, and deadlines."
                      : item.id === "exp-gfg"
                      ? "Promotional assets and event coordination for student chapter initiatives, including the “Build with AI, Deploy with Confidence” session."
                      : item.id === "exp-vga"
                      ? "Tesseract promotional posters, campus event coverage, and highlight reel contributions."
                      : "Supported community welfare and inclusive initiatives for individuals with intellectual and developmental disabilities."}
                  </p>
                  {item.id === "exp-freelance" && (
                    <a
                      href={personalInfo.editingDeskUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Open"
                      className="inline-flex items-center gap-1 mt-2 text-xs font-mono-tech text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
                    >
                      <span>Editing desk</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0">
                  {item.duration || "Ongoing"}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
