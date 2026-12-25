import type { Metadata } from "next";
import Link from "next/link";
import { personalInfo } from "@/data/personal";
import { getPublishedProjects, hasPublicLiveLink } from "@/data/projects";
import { experiences } from "@/data/experience";
import { educationItems } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import Container from "@/components/ui/Container";
import PrintButton from "@/components/recruiter/PrintButton";

export const metadata: Metadata = {
  title: "Recruiter Summary — Bhumik Shah",
  description:
    "Concise, print-friendly professional summary of Bhumik Shah (B.Tech CSBS, PDEU 2024–2028).",
};

export default function RecruiterPage() {
  const projects = getPublishedProjects();
  const primaryEdu = educationItems.find((e) => e.primary);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] py-12 md:py-16">
      <Container className="max-w-[880px]">
        {/* Top utility bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--line)] no-print">
          <Link
            href="/"
            className="text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)]"
          >
            ← Full Interactive Portfolio
          </Link>
          <div className="flex items-center gap-3">
            <PrintButton />
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              className="h-9 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              Download PDF Résumé ↗
            </a>
          </div>
        </div>

        {/* Executive Header */}
        <header className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {personalInfo.fullName}
          </h1>
          <p className="text-base text-[var(--ink-secondary)] mt-1">
            {personalInfo.degree} · {personalInfo.university} ({personalInfo.academicDuration})
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono-tech text-[var(--accent)]">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
              github.com/Bhumik1906 ↗
            </a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/bhumik1906 ↗
            </a>
            <span className="text-[var(--ink-secondary)]">{personalInfo.locationFull}</span>
          </div>
        </header>

        <div className="space-y-10 text-sm">
          {/* Projects */}
          <section>
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
              Featured Projects
            </h2>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                      {p.title} <span className="font-normal text-[var(--ink-secondary)]">— {p.category}</span>
                    </h3>
                    <div className="flex gap-4 text-xs font-mono-tech">
                      {hasPublicLiveLink(p) && p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                          Live ↗
                        </a>
                      )}
                      {p.sourceUrl && (
                        <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--ink-secondary)] hover:underline">
                          Source ↗
                        </a>
                      )}
                      <Link href={`/projects/${p.slug}`} className="text-[var(--ink-secondary)] hover:underline no-print">
                        Case Study →
                      </Link>
                    </div>
                  </div>
                  <p className="text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {p.spreadSummary}
                  </p>
                  <p className="text-xs font-mono-tech text-[var(--ink-muted)] mt-1">
                    Stack: {p.stackLine}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
              Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-[var(--ink)]">
                      {exp.role} · <span className="font-normal text-[var(--ink-secondary)]">{exp.organisation}</span>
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

          {/* Technical Skills */}
          <section>
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
              Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <strong className="text-[var(--ink)]">{cat.title}:</strong>{" "}
                  <span className="text-[var(--ink-secondary)]">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          {primaryEdu && (
            <section>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
                Education
              </h2>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="text-[var(--ink)]">
                  {primaryEdu.institution} — {primaryEdu.qualification} ({primaryEdu.detail})
                </strong>
                <span className="text-xs font-mono-tech text-[var(--ink-muted)]">
                  {primaryEdu.duration}
                </span>
              </div>
              {primaryEdu.coursework && (
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Relevant coursework: {primaryEdu.coursework.join(", ")}
                </p>
              )}
            </section>
          )}

          {/* Achievements & Certifications */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
                Hackathons
              </h2>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                {achievements.map((a) => (
                  <li key={a.id}>
                    <strong className="text-[var(--ink)]">{a.title}</strong> ({a.badge})
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-3 pb-1 border-b border-[var(--line)]">
                Certifications &amp; Workshops
              </h2>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                {certifications.map((c) => (
                  <li key={c.id}>
                    <strong className="text-[var(--ink)]">{c.title}</strong> — {c.date}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
