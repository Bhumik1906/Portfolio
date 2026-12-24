"use client";

import { siteConfig, socialLinks } from "@/data/portfolio";
import Container from "@/components/ui/Container";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#030306] py-14">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-bold tracking-[0.2em] text-lg text-white">
            {siteConfig.name}
          </span>
          <p className="text-xs text-[#8e8e9e] mt-1.5 font-mono tracking-wider">
            VIDEO EDITING &amp; MOTION DESIGN
          </p>
        </div>

        {/* Clean social channels row */}
        <div className="flex items-center gap-6">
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
        </div>

        <div className="flex items-center gap-6">
          <div className="text-xs text-[#64748b] font-mono">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Designed &amp; built with curiosity.
          </div>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-white/60 hover:text-white transition-colors text-xs"
            title="Scroll to top"
          >
            ↑
          </button>
        </div>
      </Container>
    </footer>
  );
}
