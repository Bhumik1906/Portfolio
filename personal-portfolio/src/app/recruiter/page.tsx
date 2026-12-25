import type { Metadata } from "next";
import Link from "next/link";
import { personalInfo } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { educationItems } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import PrintButton from "@/components/recruiter/PrintButton";

export const metadata: Metadata = {
  title: "Recruiter Summary — Bhumik Shah",
  description:
    "Concise, print-friendly summary of Bhumik Shah (B.Tech CSBS, PDEU 2024–2028) — projects, experience, skills, and education.",
};

export default function RecruiterPage() {
  const projects = getPublishedProjects();
  const primaryEdu = educationItems.find((e) => e.primary);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] py-12 md:py-16 gutter">
      <div className="max-w-[840px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--line)] no-print">
          <Link
            href="/"
            className="min-h-[40px] inline-flex items-center text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--violet-text)]"
          >
            ← Back to Work Index
          </Link>
          <div className="flex items-center gap-3">
            <PrintButton />
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              className="h-9 px-4 bg-[#6F63E9] hover:opacity-90 text-[#F6F5F0] text-xs font-medium inline-flex items-center gap-1.5 transition-opacity"
            >
              Download Résumé ↗
            </a>
          </div>
        </div>

        <header className="mb-10">
          <h1 className="font-display font-light text-4xl sm:text-5xl tracking-[-0.03em] text-[var(--ink)]">
            {personalInfo.fullName}
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5">
            {personalInfo.degree} · {personalInfo.university} ({personalInfo.academicDuration})
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono-tech text-[var(--violet-text)]">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
              github.com/Bhumik1906 ↗
            </a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/bhumik1906 ↗
            </a>
            <span className="text-[var(--ink-secondary)]">
              {personalInfo.locationFull}
            </span>
          </div>
        </header>

        <div className="space-y-10 text-sm">
          <section>
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
              Published Projects
            </h2>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-medium text-[var(--ink)]">
                      {p.title}{" "}
                      <span className="font-normal text-[var(--ink-secondary)]">
                        — {p.domain} ({p.year})
                      </span>
                    </h3>
                    <div className="flex gap-4 text-xs font-mono-tech">
                      {p.links.live && (
                        <a
                          href={p.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--violet-text)] hover:underline"
                        >
                          Live ↗
                        </a>
                      )}
                      {p.links.source && (
                        <a
                          href={p.links.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--ink-secondary)] hover:underline"
                        >
                          Source ↗
                        </a>
                      )}
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-[var(--ink-secondary)] hover:underline no-print"
                      >
                        Case study →
                      </Link>
                    </div>
                  </div>
                  <p className="text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {p.summary}
                  </p>
                  <p className="text-xs font-mono-tech text-[var(--ink-muted)] mt-1">
                    {p.technologies.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
              Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-[var(--ink)]">
                      {exp.role} ·{" "}
                      <span className="font-normal text-[var(--ink-secondary)]">
                        {exp.organisation}
                      </span>
                    </h3>
                    <span className="text-xs font-mono-tech text-[var(--ink-muted)]">
                      {exp.duration || "Ongoing"}
                    </span>
                  </div>
                  <p className="text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
              Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <strong className="text-[var(--ink)] font-medium">
                    {cat.title}:
                  </strong>{" "}
                  <span className="text-[var(--ink-secondary)]">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {primaryEdu && (
            <section>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
                Education
              </h2>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="text-[var(--ink)] font-medium">
                  {primaryEdu.institution} — {primaryEdu.qualification} ({primaryEdu.detail})
                </strong>
                <span className="text-xs font-mono-tech text-[var(--ink-muted)]">
                  {primaryEdu.duration}
                </span>
              </div>
              {primaryEdu.coursework && (
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Coursework: {primaryEdu.coursework.join(", ")}
                </p>
              )}
            </section>
          )}

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
                Hackathons
              </h2>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                {achievements.map((a) => (
                  <li key={a.id}>
                    <strong className="text-[var(--ink)] font-medium">
                      {a.title}
                    </strong>{" "}
                    ({a.badge})
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[var(--violet-text)] mb-3 pb-1 border-b border-[var(--line)]">
                Certifications &amp; Workshops
              </h2>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                {certifications.map((c) => (
                  <li key={c.id}>
                    <strong className="text-[var(--ink)] font-medium">
                      {c.title}
                    </strong>{" "}
                    — {c.date}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
