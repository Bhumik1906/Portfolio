"use client";

import { personalInfo, socialLinks } from "@/data/personal";
import Container from "@/components/ui/Container";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[#F4F1EA]/10 py-10 bg-[#07080A]">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-serif-display text-2xl text-[#F4F1EA] leading-none">
            {personalInfo.fullName}
          </span>
          <p className="text-[0.7rem] text-[#9BA3AF] mt-1 font-mono uppercase tracking-[0.14em]">
            Vadodara, Gujarat
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#9BA3AF] hover:text-[#E2B86B] link-underline"
            >
              {social.label} ↗
            </a>
          ))}
          <a
            href={personalInfo.videoPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[#E2B86B] hover:underline underline-offset-4"
          >
            Creative Portfolio ↗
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
            className="w-9 h-9 rounded-full border border-[#F4F1EA]/20 hover:bg-[#E2B86B] hover:border-[#E2B86B] hover:text-[#07080A] flex items-center justify-center text-[#F4F1EA] transition-colors text-xs"
          >
            ↑
          </button>
        </div>
      </Container>
    </footer>
  );
}
