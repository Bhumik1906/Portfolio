import { experiences } from "@/data/experience";
import { personalInfo } from "@/data/personal";

export default function ExperienceSection() {
  const lead = experiences.find((e) => e.id === "exp-tecnoprism");
  const rest = experiences.filter((e) => e.id !== "exp-tecnoprism");

  return (
    <section
      id="experience"
      className="bg-[var(--bg)] text-[var(--ink)] border-t border-[var(--line)] gutter py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)] mb-3">
            Experience
          </p>
          <h2 className="font-display font-light text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
            Training, roles and client work
          </h2>
        </div>

        <div className="lg:col-span-8">
          {lead && (
            <article
              id={lead.id}
              className="pb-8 border-b border-[var(--line)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--ink)]">
                  {lead.organisation}
                </h3>
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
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
                className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="max-w-[56ch]">
                  <h3 className="text-base font-medium text-[var(--ink)]">
                    {item.role} —{" "}
                    <span className="font-normal text-[var(--ink-secondary)]">
                      {item.organisation}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)] leading-relaxed">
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
                      className="inline-flex items-center gap-1 mt-1.5 text-xs font-mono-tech text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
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
