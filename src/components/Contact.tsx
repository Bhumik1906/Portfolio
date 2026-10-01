"use client";

import { useState } from "react";
import { socialLinks } from "@/data/portfolio";
import Container from "@/components/ui/Container";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "bhumik1906@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="section-padding relative border-t border-white/[0.06] overflow-hidden">
      <Container>
        {/* Controlled Content Block (max-w-3xl) Strictly Grid-Aligned */}
        <div className="max-w-3xl">
          {/* Section Eyebrow */}
          <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block mb-3">
            05 / COLLABORATION
          </span>

          {/* Large Bold Heading */}
          <h2 className="text-[clamp(2.8rem,7vw,5.5rem)] font-bold tracking-[-0.04em] text-white leading-[1.0] mb-6">
            LET&apos;S BUILD
            <br />
            SOMETHING.
          </h2>

          {/* Supporting Text with controlled max-width */}
          <p className="text-base md:text-lg text-[#94a3b8] max-w-xl leading-relaxed mb-10 font-normal">
            Have an idea, video project, or creative website in mind? I&apos;m available for freelance commissions and select collaborations worldwide.
          </p>

          {/* Aligned Buttons: Consistent Height, Padding, and Border Radius */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href={`mailto:${email}`}
              data-cursor="EMAIL"
              className="h-12 px-8 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-white/90 transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)]"
            >
              <span>START A PROJECT</span>
              <span className="text-sm">↗</span>
            </a>

            <button
              onClick={handleCopy}
              data-cursor="COPY"
              className="h-12 px-7 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 text-[#cbd5e1] font-mono text-xs tracking-wider transition-all"
            >
              <span>{copied ? "COPIED TO CLIPBOARD! ✓" : `COPY EMAIL // ${email}`}</span>
            </button>
          </div>

          {/* Social Links Row strictly aligned to the same baseline */}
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
                {social.label} @bhumik1906 ↗
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
