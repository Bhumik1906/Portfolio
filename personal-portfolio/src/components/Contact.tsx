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
    <section id="contact" className="section-padding">
      <Container>
        <div className="bg-[#111318] text-[#F7F5F0] rounded-2xl p-8 sm:p-12 md:p-16">
          <div className="max-w-3xl">
            <span className="text-[0.72rem] font-mono tracking-[0.16em] text-[#8AD1C1] uppercase block mb-4">
              09 / Contact
            </span>

            <h2 className="font-serif-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98] text-white mb-5">
              Let&apos;s work together.
            </h2>

            <p className="text-base md:text-lg text-[#D1D5DB] max-w-xl leading-relaxed mb-8">
              {personalInfo.contactDescription}
            </p>

            <div className="mb-8">
              <span className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#9CA3AF] block mb-2.5">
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
                      className={`px-3.5 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                        active
                          ? "bg-[#F7F5F0] text-[#111318] border-[#F7F5F0] font-semibold"
                          : "bg-transparent text-[#D1D5DB] border-white/20 hover:border-white/50"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a
                href={mailtoHref}
                className="h-12 px-7 rounded-md bg-[#F7F5F0] hover:bg-white text-[#111318] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>Send Email</span>
                <span>↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="h-12 px-6 rounded-md border border-white/25 hover:border-white/55 text-[#F7F5F0] font-mono text-xs transition-colors"
              >
                {copied
                  ? "Copied to clipboard ✓"
                  : `Copy Email // ${personalInfo.email}`}
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhumik-Shah-Resume.pdf"
                className="h-12 px-6 rounded-md border border-white/20 hover:border-[#8AD1C1] text-[#8AD1C1] font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <span>Resume</span>
                <span>↓</span>
              </a>
            </div>

            <div className="pt-7 border-t border-white/15 flex flex-wrap items-center gap-7">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-mono text-[#D1D5DB] hover:text-white transition-colors link-underline"
                >
                  {social.label} {social.handle} ↗
                </a>
              ))}
              <a
                href={personalInfo.videoPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-mono text-[#8AD1C1] hover:text-white transition-colors link-underline"
              >
                Video Portfolio ↗
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
