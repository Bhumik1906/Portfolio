"use client";

import { useState } from "react";
import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import WorkIndexGuide from "@/components/home/WorkIndexGuide";
import TransitionLink from "@/components/transitions/TransitionLink";
import { HandArrow } from "@/components/sketchbook/Illustrations";

export default function Hero() {
  const [bloomCount, setBloomCount] = useState(0);

  return (
    <section
      id="hero"
      className="hero-play relative bg-[var(--bg)] text-[var(--ink)] min-h-[calc(100svh-24px)] flex flex-col justify-between pt-[72px] pb-6 md:pt-[78px] md:pb-8 gutter overflow-x-clip"
    >
      <div className="max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left — oversized editorial display masthead (~171px@1366, ~180px@1440, ~128px@1024, ~86px@390) */}
        <div className="lg:col-span-7 xl:col-span-7 scroll-hero-text flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-5 hero-entrance-mask">
            <span className="hero-fade-in inline-flex items-center gap-2 font-mono-tech text-[0.72rem] sm:text-xs tracking-[0.08em] text-[var(--ink-secondary)]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--violet)]" />
              {personalInfo.location} · {personalInfo.cohortLabel}
            </span>
          </div>

          <h1 className="font-display font-medium text-[clamp(3.9rem,12.5vw,11.25rem)] max-[360px]:text-[3.5rem] leading-[0.84] tracking-[-0.052em] text-[var(--ink)] uppercase select-text">
            <span className="hero-entrance-mask">
              <span className="block hero-line-1">{personalInfo.firstName}</span>
            </span>
            <span className="hero-entrance-mask">
              <span className="hero-line-2 flex items-center gap-[0.12em]">
                <span>{personalInfo.lastName}</span>
                <button
                  type="button"
                  onClick={() => setBloomCount((c) => c + 1)}
                  data-cursor="Bloom"
                  aria-label="Spin Bhumik's printer's flower"
                  className="hero-flower-in inline-flex items-center justify-center cursor-pointer focus-visible:outline-[var(--violet-text)]"
                >
                  <span
                    key={bloomCount}
                    className={`scroll-hero-flower inline-flex ${
                      bloomCount > 0 ? "flower-click-spin" : ""
                    }`}
                  >
                    <PrintersFlower
                      size={96}
                      color="var(--violet)"
                      secondaryColor="var(--violet-text)"
                      centerColor="var(--bg)"
                      className="w-[0.44em] h-[0.44em] translate-y-[0.02em]"
                    />
                  </span>
                </button>
              </span>
            </span>
          </h1>

          <div className="hero-entrance-mask mt-7 sm:mt-9">
            <p className="hero-fade-in text-[1.12rem] sm:text-[1.35rem] font-normal text-[var(--ink)] leading-[1.42] max-w-[36ch]">
              I build software, automate repetitive work{" "}
              <span className="text-[var(--violet-text)] font-medium">
                and edit videos.
              </span>
            </p>
          </div>
        </div>

        {/* Right — tactile 3D accordion folded Work Index */}
        <div className="lg:col-span-5 xl:col-span-5 scroll-hero-guide">
          <WorkIndexGuide />
        </div>
      </div>

      {/* Minimal bottom information row */}
      <div className="max-w-[1440px] w-full mx-auto pt-4 mt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs font-mono-tech text-[var(--ink-secondary)]">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <a
            href="#work"
            data-cursor="View"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
          >
            <span>Selected work</span>
            <span aria-hidden="true">↓</span>
          </a>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
            className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
          >
            GitHub ↗
          </a>

          <TransitionLink
            href="/recruiter"
            data-cursor="View"
            className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
          >
            Recruiter view →
          </TransitionLink>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[var(--ink-muted)]">
          <span className="font-hand text-base text-[var(--violet-text)] -rotate-2">
            scroll to turn the page
          </span>
          <HandArrow direction="down-right" className="w-7 h-5 text-[var(--violet-text)]" />
        </div>
      </div>
    </section>
  );
}
