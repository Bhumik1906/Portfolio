"use client";

import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#030306] py-14">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-bold tracking-[0.18em] text-lg text-white">
            {personalInfo.displayName}
          </span>
          <p className="text-xs text-[#8e8e9e] mt-1.5 font-mono tracking-[0.16em]">
            {personalInfo.identityLine}
          </p>
          <p className="text-[0.7rem] text-[#64748b] mt-1 font-mono">
            {personalInfo.location}
          </p>
        </div>

        {/* Social & Email Row */}
        <div className="flex flex-wrap items-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#8e8e9e] hover:text-white transition-colors link-underline"
            >
              {social.label} ↗
            </a>
          ))}
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-xs font-mono text-[#8e8e9e] hover:text-white transition-colors link-underline"
          >
            Email ↗
          </a>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-xs text-[#64748b] font-mono">
            &copy; {new Date().getFullYear()} {personalInfo.fullName}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-white/60 hover:text-white transition-colors text-xs"
          >
            ↑
          </button>
        </div>
      </Container>
    </footer>
  );
}
