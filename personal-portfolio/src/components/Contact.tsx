"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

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
        <div className="bg-[#111318] text-[#F7F5F0] rounded-2xl p-8 sm:p-12 md:p-16">
          <div className="max-w-2xl">
            <span className="text-[0.72rem] font-mono tracking-[0.16em] text-[#8AD1C1] uppercase block mb-4">
              08 / Contact
            </span>

            <h2 className="font-serif-display text-[clamp(2.8rem,6.5vw,5rem)] leading-[0.98] text-white mb-5">
              {personalInfo.contactHeading}
            </h2>

            <p className="text-base md:text-lg text-[#D1D5DB] leading-relaxed mb-8">
              {personalInfo.contactDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href={`mailto:${personalInfo.email}`}
                className="h-11 px-6 rounded-md bg-[#F7F5F0] hover:bg-white text-[#111318] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>{personalInfo.email}</span>
                <span>↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="h-11 px-5 rounded-md border border-white/25 hover:border-white/55 text-[#F7F5F0] font-mono text-xs transition-colors"
              >
                {copied ? "Copied ✓" : "Copy Email"}
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                className="h-11 px-5 rounded-md border border-white/20 hover:border-[#8AD1C1] text-[#8AD1C1] font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <span>Resume</span>
                <span>↓</span>
              </a>
            </div>

            <div className="pt-7 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-mono text-[#D1D5DB] hover:text-white link-underline"
                  >
                    {social.label} ↗
                  </a>
                ))}
              </div>

              <div className="text-xs sm:text-sm text-[#9CA3AF]">
                Looking for my video editing work?{" "}
                <a
                  href={personalInfo.videoPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8AD1C1] hover:text-white underline underline-offset-4"
                >
                  Creative Portfolio ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
