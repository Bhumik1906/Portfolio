"use client";

import { useState } from "react";
import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import TransitionLink from "@/components/transitions/TransitionLink";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="bg-[var(--bg)] text-[var(--ink)] border-t border-[var(--line)] gutter pt-20 pb-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-14 border-b border-[var(--line)]">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)]">
              Contact
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="font-display font-light text-[clamp(1.7rem,4vw,3.1rem)] leading-tight tracking-[-0.03em] text-[var(--ink)] hover:text-[var(--violet-text)] transition-colors break-all"
            >
              {personalInfo.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="min-h-[44px] px-4 border border-[var(--line-strong)] hover:border-[var(--violet)] text-xs font-mono-tech text-[var(--ink)] hover:text-[var(--violet-text)] transition-colors"
            >
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-xs font-mono-tech text-[var(--ink-secondary)]">
          <div className="flex items-center gap-2.5">
            <PrintersFlower
              size={18}
              color="var(--violet)"
              secondaryColor="var(--violet-text)"
              centerColor="var(--ink)"
            />
            <span>
              {personalInfo.fullName} · {personalInfo.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              GitHub ↗
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              LinkedIn ↗
            </a>
            <TransitionLink
              href="/recruiter"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              Recruiter view
            </TransitionLink>
            <a
              href={personalInfo.editingDeskUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              Video work ↗
            </a>
          </div>

          <div className="flex items-center gap-5">
            <span>© {new Date().getFullYear()} {personalInfo.fullName}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="min-h-[40px] inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
