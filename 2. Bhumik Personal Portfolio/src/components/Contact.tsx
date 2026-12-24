"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(
    personalInfo.contactTopics[0]
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    selectedTopic
  )}`;

  return (
    <section
      id="contact"
      className="section-padding relative border-t border-white/[0.06] overflow-hidden"
    >
      <Container>
        <div className="max-w-3xl">
          <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block mb-3">
            09 / CONTACT
          </span>

          <h2 className="text-[clamp(2.4rem,6.4vw,5rem)] font-bold tracking-[-0.04em] text-white leading-[1.02] mb-6">
            {personalInfo.contactHeading}
          </h2>

          <p className="text-base md:text-lg text-[#94a3b8] max-w-xl leading-relaxed mb-8 font-normal">
            {personalInfo.contactDescription}
          </p>

          {/* Optional Enquiry Topic Selector */}
          <div className="mb-8">
            <span className="text-[0.68rem] font-mono uppercase tracking-[0.2em] text-[#71717a] block mb-2.5">
              Topic (Optional)
            </span>
            <div className="flex flex-wrap gap-2">
              {personalInfo.contactTopics.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                      active
                        ? "bg-white text-black border-white font-semibold"
                        : "bg-white/[0.02] text-[#94a3b8] border-white/10 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <a
              href={mailtoHref}
              data-cursor="EMAIL"
              className="h-12 px-8 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)]"
            >
              <span>Send Email</span>
              <span className="text-sm">↗</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              data-cursor="COPY"
              className="h-12 px-6 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 text-[#cbd5e1] font-mono text-xs tracking-wider transition-all"
            >
              <span>
                {copied
                  ? "Copied to clipboard ✓"
                  : `Copy Email // ${personalInfo.email}`}
              </span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhumik-Shah-Resume.pdf"
              data-cursor="PDF"
              className="h-12 px-6 rounded-full border border-white/15 hover:border-[#6c63ff]/50 text-[#e2e8f0] hover:text-white font-mono text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
            >
              <span>Resume</span>
              <span>↓</span>
            </a>
          </div>

          {/* Social Links Row */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-8 md:gap-12">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="text-xs sm:text-sm font-mono text-[#94a3b8] hover:text-white transition-colors link-underline"
              >
                {social.label} {social.handle} ↗
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
