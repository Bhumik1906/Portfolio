"use client";

import Link from "next/link";
import { useState } from "react";
import { personalInfo } from "@/data/personal";
import BSLogo from "@/components/brand/BSLogo";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/effects/MagneticButton";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="pt-20 pb-14">
      <Container className="max-w-[1280px]">
        <div className="surface-card rounded-3xl p-8 sm:p-12 md:p-14 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-4">
              05 / Contact
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold tracking-[-0.035em] leading-[1.02] text-[var(--ink)]">
              Let’s build something useful.
            </h2>
            <p className="mt-4 text-base text-[var(--ink-secondary)] leading-relaxed">
              Open to conversations about software development, financial technology, automation, internships, and thoughtful collaborations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href={`mailto:${personalInfo.email}`}
                  data-cursor="EMAIL"
                  className="h-12 px-7 rounded-full bg-[var(--accent)] hover:opacity-90 text-[var(--accent-ink)] font-semibold text-sm inline-flex items-center gap-2 transition-opacity"
                >
                  <span>{personalInfo.email}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                data-cursor="COPY"
                className="h-12 px-5 rounded-full border border-[var(--line-strong)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink)] transition-colors"
              >
                {copied ? "Copied ✓" : "Copy Email"}
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                data-cursor="PDF"
                className="h-12 px-5 rounded-full border border-[var(--line)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--ink)] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Résumé</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs font-mono-tech text-[var(--ink-secondary)]">
          <div className="flex items-center gap-3">
            <BSLogo size={26} />
            <span>
              {personalInfo.fullName} · {personalInfo.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] link-underline">
              GitHub ↗
            </a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] link-underline">
              LinkedIn ↗
            </a>
            <Link href="/playground" className="hover:text-[var(--ink)] link-underline">
              Playground
            </Link>
            <Link href="/recruiter" className="hover:text-[var(--ink)] link-underline">
              Recruiter Mode
            </Link>
            <a href={personalInfo.videoPortfolioUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
              Creative Portfolio ↗
            </a>
          </div>

          <div className="flex items-center gap-5">
            <span>© {new Date().getFullYear()} {personalInfo.fullName}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full border border-[var(--line-strong)] hover:border-[var(--accent)] text-[var(--ink)] inline-flex items-center justify-center transition-colors"
            >
              ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
