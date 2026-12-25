"use client";

import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import WorkIndexGuide from "@/components/home/WorkIndexGuide";
import TransitionLink from "@/components/transitions/TransitionLink";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-[var(--bg)] text-[var(--ink)] pt-[88px] pb-16 md:pt-[108px] md:pb-24 gutter overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left — tightly set two-line BHUMIK / SHAH masthead (~half width on desktop) */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-center">
          <p className="font-mono-tech text-xs tracking-[0.08em] text-[var(--ink-secondary)] mb-5">
            {personalInfo.location} · {personalInfo.cohortLabel}
          </p>

          <h1 className="font-display font-light text-[clamp(3.6rem,9.2vw,8.4rem)] leading-[0.88] tracking-[-0.045em] text-[var(--ink)] uppercase select-text">
            <span className="block">{personalInfo.firstName}</span>
            <span className="flex items-center gap-[0.16em]">
              <span>{personalInfo.lastName}</span>
              <PrintersFlower
                size={52}
                color="var(--violet)"
                secondaryColor="var(--violet-text)"
                centerColor="var(--bg)"
                className="w-[0.44em] h-[0.44em] translate-y-[0.02em]"
              />
            </span>
          </h1>

          <p className="mt-7 text-[1.08rem] sm:text-[1.28rem] font-normal text-[var(--ink)] leading-[1.45] max-w-[34ch]">
            {personalInfo.heroLine}
          </p>

          {/* Quiet lower utility row — no repeated résumé/recruiter pills */}
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-mono-tech text-[var(--ink-secondary)]">
            <a
              href="#work"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              <span>Selected work</span>
              <span aria-hidden="true">↓</span>
            </a>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              GitHub ↗
            </a>

            <TransitionLink
              href="/recruiter"
              className="min-h-[44px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              Recruiter view →
            </TransitionLink>
          </div>
        </div>

        {/* Right — slightly tilted tactile three-panel accordion guide */}
        <div className="lg:col-span-6 xl:col-span-5">
          <WorkIndexGuide />
        </div>
      </div>
    </section>
  );
}
