"use client";

import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[#111318]/12 py-12 bg-[#F7F5F0]">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-serif-display text-2xl text-[#111318] leading-none">
            {personalInfo.fullName}
          </span>
          <p className="text-[0.7rem] text-[#4B5262] mt-1 font-mono uppercase tracking-[0.14em]">
            {personalInfo.identityLine} · {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#4B5262] hover:text-[#0F5C4D] transition-colors link-underline"
            >
              {social.label} ↗
            </a>
          ))}
          <a
            href={personalInfo.videoPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4"
          >
            Video Portfolio ↗
          </a>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-[#6B7280] font-mono">
            &copy; {new Date().getFullYear()} {personalInfo.fullName}
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-md border border-[#111318]/20 hover:bg-[#111318] hover:text-white flex items-center justify-center text-[#111318] transition-colors text-xs"
          >
            ↑
          </button>
        </div>
      </Container>
    </footer>
  );
}
