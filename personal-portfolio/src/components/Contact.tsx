"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";
import TiltCard from "@/components/effects/TiltCard";
import MagneticWrap from "@/components/effects/MagneticWrap";
import { MotionReveal } from "@/components/effects/MotionReveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="section-padding">
      <Container>
        <MotionReveal>
          <TiltCard
            intensity={2.5}
            className="rounded-3xl bg-gradient-to-br from-[#141720] via-[#0E1015] to-[#07080A] border border-[#E2B86B]/25 p-8 sm:p-12 md:p-16 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="max-w-2xl">
              <span className="text-[0.72rem] font-mono tracking-[0.18em] text-[#E2B86B] uppercase block mb-4">
                08 / Contact
              </span>

              <h2 className="font-serif-display text-[clamp(3rem,7vw,5.4rem)] leading-[0.95] text-[#F4F1EA] mb-5">
                {personalInfo.contactHeading}
              </h2>

              <p className="text-base md:text-lg text-[#9BA3AF] leading-relaxed mb-9">
                {personalInfo.contactDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-11">
                <MagneticWrap>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="h-12 px-7 rounded-full bg-[#E2B86B] hover:bg-[#F4F1EA] text-[#07080A] font-semibold text-sm inline-flex items-center gap-2 transition-colors shadow-[0_0_28px_rgba(226,184,107,0.28)]"
                  >
                    <span>{personalInfo.email}</span>
                    <span>↗</span>
                  </a>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-live="polite"
                  className="h-12 px-6 rounded-full border border-[#F4F1EA]/20 hover:border-[#E2B86B] text-[#F4F1EA] font-mono text-xs transition-colors"
                >
                  {copied ? "Copied ✓" : "Copy Email"}
                </button>

                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Bhumik-Shah-Resume.pdf"
                  className="h-12 px-6 rounded-full border border-[#E2B86B]/35 hover:bg-[#E2B86B]/10 text-[#E2B86B] font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>Resume</span>
                  <span>↓</span>
                </a>
              </div>

              <div className="pt-7 border-t border-[#F4F1EA]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-mono text-[#CBD5E1] hover:text-[#E2B86B] link-underline"
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>

                <div className="text-xs sm:text-sm text-[#9BA3AF]">
                  Looking for my video editing work?{" "}
                  <a
                    href={personalInfo.videoPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E2B86B] hover:text-[#F4F1EA] underline underline-offset-4"
                  >
                    Creative Portfolio ↗
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </MotionReveal>
      </Container>
    </section>
  );
}
