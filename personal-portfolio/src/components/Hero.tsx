"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { DisciplineId, disciplines, personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/effects/MagneticButton";

const SignatureSculpture = dynamic(
  () => import("@/components/effects/SignatureSculpture"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-[var(--line)] animate-pulse" />
      </div>
    ),
  }
);

export default function Hero() {
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineId>("engineering");

  const current =
    disciplines.find((d) => d.id === activeDiscipline) || disciplines[0];

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-[96px] pb-14 border-b border-[var(--line)] overflow-hidden"
    >
      {/* Subtle architectural radial gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[620px] h-[620px] rounded-full blur-[120px] opacity-25"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
      />

      <Container className="max-w-[1280px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 7 columns — Immediate readable identity */}
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[var(--accent)] mb-5">
              {personalInfo.location} · {personalInfo.cohortLabel}
            </p>

            <h1 className="font-display text-[clamp(3.2rem,7.8vw,6.2rem)] font-bold tracking-[-0.04em] leading-[0.94] text-[var(--ink)]">
              {personalInfo.fullName}
            </h1>

            <p className="mt-5 font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[var(--ink)] max-w-[26ch]">
              {personalInfo.heroHeadline}
            </p>

            <p className="mt-5 text-[0.98rem] md:text-[1.06rem] text-[var(--ink-secondary)] leading-[1.68] max-w-[56ch]">
              {personalInfo.heroSupporting}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <a
                  href="#work"
                  onClick={scrollToWork}
                  data-cursor="EXPLORE"
                  className="h-12 px-7 rounded-full bg-[var(--accent)] hover:opacity-90 text-[var(--accent-ink)] text-sm font-semibold inline-flex items-center gap-2 transition-opacity"
                >
                  <span>Explore Projects</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  data-cursor="PDF"
                  className="h-12 px-6 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--ink)] text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Download Résumé</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </MagneticButton>

              <Link
                href="/recruiter"
                data-cursor="FAST"
                className="min-h-[44px] px-2 text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)] inline-flex items-center gap-1 link-underline"
              >
                Recruiter View →
              </Link>
            </div>

            {/* External quick row */}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-mono-tech text-[var(--ink-secondary)]">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] link-underline"
              >
                GitHub ↗
              </a>
              <span className="opacity-30">/</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink)] link-underline"
              >
                LinkedIn ↗
              </a>
              <span className="opacity-30">/</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[var(--ink)] link-underline"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Right 5 columns — Personal OS Signature 3D Sculpture + Discipline Switcher */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full h-[300px] sm:h-[380px] relative">
              <SignatureSculpture discipline={activeDiscipline} />
            </div>

            {/* Subtle Discipline Lens Control */}
            <div className="w-full max-w-[400px] mt-2">
              <div
                role="tablist"
                aria-label="Explore disciplines"
                className="grid grid-cols-4 gap-1 p-1 rounded-full bg-[var(--surface)] border border-[var(--line)]"
              >
                {disciplines.map((d) => {
                  const active = d.id === activeDiscipline;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDiscipline(d.id)}
                      className={`py-1.5 rounded-full text-[0.68rem] font-mono-tech transition-colors ${
                        active
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 text-center">
                <p className="text-xs font-medium text-[var(--ink)]">
                  {current.tagline}
                </p>
                <p className="text-[0.74rem] text-[var(--ink-secondary)] mt-0.5 leading-relaxed">
                  {current.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
