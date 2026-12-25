import { personalInfo } from "@/data/personal";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { educationItems } from "@/data/education";
import { currentlyGroups, currentlyLastUpdated } from "@/data/research";
import { TornEdgeDivider } from "@/components/sketchbook/Illustrations";

export default function About() {
  const primaryEdu = educationItems.find((e) => e.primary);
  const secondaryEdu = educationItems.filter((e) => !e.primary);

  return (
    <>
      {/* Chapter 04 — Personal story with washi-taped index notes */}
      <section
        id="about"
        className="relative bg-[var(--bg)] text-[var(--ink)]"
      >
        <TornEdgeDivider fill="#080808" bg="#F1EFE6" id="about-torn-top" />

        <div className="max-w-[1440px] mx-auto gutter py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)]">
              Chapter 04 · About
            </p>
            <h2 className="font-display font-normal text-[clamp(2.2rem,3.9vw,3.2rem)] leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Software, automation and editing
            </h2>

            {personalInfo.aboutParagraphs.map((p, i) => (
              <p
                key={i}
                className="text-base sm:text-[1.04rem] text-[var(--ink-secondary)] leading-[1.72] max-w-[54ch]"
              >
                {p}
              </p>
            ))}

            <blockquote className="pt-2 pl-4 border-l-2 border-[var(--violet)] text-sm text-[var(--ink)] leading-relaxed max-w-[46ch]">
              {personalInfo.learningNote}
            </blockquote>
          </div>

          {/* Right — honest printed index cards (no fabricated portrait or stock photography) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pt-8 items-start">
            <div className="relative scroll-about-card-a">
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-2.5 left-8 w-16 h-5 -rotate-[6deg] z-10 pointer-events-none"
              />
              <div className="paper-texture bg-[#F1EFE6] text-[#141417] p-6 sm:p-7 border border-[#141417]/12 shadow-[0_20px_42px_rgba(0,0,0,0.42)]">
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[#4337BA] mb-2">
                  Desk note · 01
                </p>
                <h3 className="font-display text-xl font-medium leading-snug mb-2">
                  {personalInfo.universityShort} · ’28
                </h3>
                <p className="text-sm text-[#4C4B46] leading-relaxed">
                  {personalInfo.degree}, {personalInfo.university} ({personalInfo.academicDuration}).
                </p>
                <p className="mt-4 font-hand text-lg text-[#4337BA] -rotate-1">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            <div className="relative sm:mt-10 scroll-about-card-b">
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-2.5 right-8 w-16 h-5 rotate-[5deg] z-10 pointer-events-none"
              />
              <div className="paper-texture bg-[#DCDDE5] text-[#111116] p-6 sm:p-7 border border-[#111116]/12 shadow-[0_20px_42px_rgba(0,0,0,0.42)]">
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[#4337BA] mb-2">
                  Desk note · 02
                </p>
                <h3 className="font-display text-xl font-medium leading-snug mb-2">
                  Editing &amp; client work
                </h3>
                <p className="text-sm text-[#42434F] leading-relaxed">
                  Delivered video editing and design work independently for 50+ creator and brand clients on a separate creative desk.
                </p>
                <a
                  href={personalInfo.editingDeskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  className="inline-flex items-center gap-1 mt-4 font-mono-tech text-xs text-[#4337BA] hover:text-[#111116] quiet-link"
                >
                  <span>Visit editing desk</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 05 — Layered printed document deck (Education, Hackathons, Certifications, Currently) */}
      <section
        id="credentials"
        className="work-band relative bg-[var(--work-bg)] text-[var(--work-ink)]"
      >
        <TornEdgeDivider fill="#DCDDE5" bg="var(--bg)" id="cred-torn-top" />

        <div className="max-w-[1440px] mx-auto gutter py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--work-violet)] mb-2">
                Chapter 05 · Records
              </p>
              <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.03em] text-[var(--work-ink)]">
                Education, hackathons &amp; credentials
              </h2>
            </div>
            <span className="font-hand text-xl text-[var(--work-violet)] -rotate-2">
              verified slips
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Education slip */}
            <div
              id="education"
              className="lg:col-span-6 corner-curl bg-[#F6F5F0] border border-[var(--work-line)] p-6 sm:p-7 shadow-[0_12px_28px_rgba(17,17,22,0.08)]"
            >
              <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--work-violet)] mb-3">
                Education &amp; coursework
              </h3>
              <p className="font-display text-lg font-medium text-[var(--work-ink)]">
                {primaryEdu?.institution}
              </p>
              <p className="text-xs font-mono-tech text-[var(--work-muted)] mt-0.5 mb-4">
                {primaryEdu?.qualification} · {primaryEdu?.duration}
              </p>
              {primaryEdu?.coursework && (
                <p className="text-sm text-[var(--work-muted)] leading-relaxed mb-4">
                  {primaryEdu.coursework.join(" · ")}
                </p>
              )}
              <div className="pt-3 border-t border-[var(--work-line)] space-y-1 text-xs text-[var(--work-muted)]">
                {secondaryEdu.map((s) => (
                  <p key={s.id}>
                    {s.institution} — {s.qualification}
                    {s.score ? ` (${s.score})` : ""}
                  </p>
                ))}
              </div>
              <span className="corner-curl-flap" aria-hidden="true" />
            </div>

            {/* Hackathons slip */}
            <div
              id="achievements"
              className="lg:col-span-6 bg-[#F6F5F0] border border-[var(--work-line)] p-6 sm:p-7 shadow-[0_12px_28px_rgba(17,17,22,0.08)]"
            >
              <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--work-violet)] mb-3">
                Hackathons &amp; recognition
              </h3>
              <ul className="divide-y divide-[var(--work-line)] text-sm">
                {achievements.map((a) => (
                  <li
                    key={a.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <span className="text-[var(--work-ink)] font-medium">
                      {a.title}{" "}
                      <span className="font-normal text-[var(--work-muted)]">
                        — {a.badge}
                      </span>
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--work-muted)] shrink-0">
                      {a.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications slip */}
            <div
              id="certifications"
              className="lg:col-span-7 bg-[#F6F5F0] border border-[var(--work-line)] p-6 sm:p-7 shadow-[0_12px_28px_rgba(17,17,22,0.08)]"
            >
              <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--work-violet)] mb-3">
                Certifications &amp; workshops
              </h3>
              <ul className="divide-y divide-[var(--work-line)] text-sm">
                {certifications.map((c) => (
                  <li
                    key={c.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                  >
                    <div>
                      <span className="text-[var(--work-ink)] font-medium">
                        {c.title}
                      </span>
                      <span className="block sm:inline sm:ml-2 text-xs text-[var(--work-muted)]">
                        {c.type} · {c.issuer}
                      </span>
                    </div>
                    <div className="font-mono-tech text-xs text-[var(--work-muted)] shrink-0 flex items-center gap-3">
                      <span>{c.date}</span>
                      {c.verifyUrl && (
                        <a
                          href={c.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Open"
                          className="text-[var(--work-violet)] hover:underline"
                        >
                          Verify ↗
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Currently notebook card */}
            <div
              id="currently"
              className="lg:col-span-5 bg-[#111116] text-[#F6F5F0] p-6 sm:p-7 border border-[#111116]/20 shadow-[0_14px_30px_rgba(17,17,22,0.14)]"
            >
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[#A49AFF]">
                  Currently
                </h3>
                <span className="font-mono-tech text-[0.65rem] text-[#BEBDB6]">
                  Updated {currentlyLastUpdated}
                </span>
              </div>
              <div className="space-y-4 text-xs text-[#BEBDB6]">
                {currentlyGroups.map((g) => (
                  <div key={g.label}>
                    <h4 className="font-medium text-[#F6F5F0] mb-1">
                      {g.label}
                    </h4>
                    <ul className="space-y-0.5">
                      {g.items.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
