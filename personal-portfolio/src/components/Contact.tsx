"use client";

import { useState } from "react";
import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import TransitionLink from "@/components/transitions/TransitionLink";
import {
  SignatureFlourish,
  SmileySticker,
  TornEdgeDivider,
} from "@/components/sketchbook/Illustrations";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);
  const [flowerSpin, setFlowerSpin] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[var(--bg)] text-[var(--ink)]"
    >
      <TornEdgeDivider fill="#080808" bg="#DCDDE5" id="contact-torn-top" />

      <div className="max-w-[1440px] mx-auto gutter pt-20 pb-12">
        {/* Physical folded closing letter / envelope */}
        <div className="paper-stage relative max-w-[920px] mx-auto mb-16">
          {/* Top envelope flap that rotates open on scroll */}
          <div
            aria-hidden="true"
            className="scroll-envelope-flap paper-texture relative z-20 h-14 bg-[#E8E4D8] border border-[#141417]/15 border-b-0 flex items-center justify-center shadow-[0_-6px_18px_rgba(0,0,0,0.2)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span className="w-8 h-8 rounded-full bg-[#6F63E9] flex items-center justify-center shadow-sm">
              <PrintersFlower
                size={18}
                color="#F6F5F0"
                secondaryColor="#A49AFF"
                centerColor="#141417"
              />
            </span>
          </div>

          <div className="paper-texture relative z-10 bg-[#F1EFE6] text-[#141417] p-8 sm:p-12 border border-[#141417]/14 shadow-[0_28px_60px_rgba(0,0,0,0.55)]">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[#4337BA]">
                  Closing Note · Contact
                </p>
                <p className="mt-1 font-hand text-2xl text-[#141417]">
                  Say hello, share a problem, or send a role.
                </p>
              </div>
              <SmileySticker className="w-11 h-11 rotate-[6deg] shrink-0" />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 py-6 border-y border-dashed border-[#141417]/22">
              <a
                href={`mailto:${personalInfo.email}`}
                data-cursor="Open"
                className="font-display font-medium text-[clamp(1.55rem,4vw,2.9rem)] leading-tight tracking-[-0.035em] text-[#141417] hover:text-[#4337BA] transition-colors break-all"
              >
                {personalInfo.email}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                data-cursor="Copy"
                aria-live="polite"
                className="min-h-[44px] px-4 bg-[#141417] hover:bg-[#6F63E9] text-[#F6F5F0] text-xs font-mono-tech transition-colors cursor-pointer"
              >
                {copied ? "Copied ✓" : "Copy email"}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[#4337BA]">
                <SignatureFlourish className="w-24 h-5" />
                <span className="font-mono-tech text-[0.68rem] text-[#4C4B46]">
                  Vadodara, IN
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="min-h-[40px] inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#141417] hover:text-[#4337BA] transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet bottom links row + technical colophon drawer */}
        <div className="pt-8 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-xs font-mono-tech text-[var(--ink-secondary)]">
          <button
            type="button"
            onClick={() => {
              setFlowerSpin(false);
              requestAnimationFrame(() => setFlowerSpin(true));
            }}
            data-cursor="Bloom"
            className="flex items-center gap-2.5 cursor-pointer hover:text-[var(--ink)] transition-colors"
          >
            <PrintersFlower
              size={18}
              color="var(--violet)"
              secondaryColor="var(--violet-text)"
              centerColor="var(--ink)"
              className={flowerSpin ? "flower-click-spin" : ""}
            />
            <span>
              {personalInfo.fullName} · {personalInfo.location}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              GitHub ↗
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              LinkedIn ↗
            </a>
            <TransitionLink
              href="/recruiter"
              data-cursor="View"
              className="min-h-[40px] inline-flex items-center hover:text-[var(--ink)] quiet-link"
            >
              Recruiter view
            </TransitionLink>
            <a
              href={personalInfo.editingDeskUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="min-h-[40px] inline-flex items-center text-[var(--violet-text)] hover:text-[var(--ink)] quiet-link"
            >
              Video work ↗
            </a>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setColophonOpen((o) => !o)}
              className="min-h-[40px] inline-flex items-center text-[var(--ink-muted)] hover:text-[var(--violet-text)] underline underline-offset-4 cursor-pointer"
            >
              How this site folds
            </button>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>

        {colophonOpen && (
          <div className="mt-6 p-5 bg-[var(--surface)] border border-[var(--line-strong)] text-xs text-[var(--ink-secondary)] max-w-[74ch] leading-relaxed">
            <p className="font-mono-tech uppercase tracking-[0.12em] text-[var(--violet-text)] mb-2">
              Technical colophon
            </p>
            <p>
              The Work Index uses nested CSS <code className="text-[var(--ink)]">preserve-3d</code> hinges and SVG grain instead of a heavy WebGL runtime. Scroll motion is coordinated by one passive listener writing CSS custom properties inside a single <code className="text-[var(--ink)]">requestAnimationFrame</code> batch — zero scroll hijacking and zero React re-renders per frame. The violet ink trail uses Canvas 2D quadratic curves and halts its loop immediately once idle.
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}
