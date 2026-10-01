"use client";

import { skills } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Skills() {
  const skillDescriptions: Record<string, string> = {
    "VIDEO EDITING": "Narrative pacing, commercial storytelling, and color grading crafted to engage audiences.",
    "WEB DEVELOPMENT": "High-performance responsive applications, clean component architecture, and modern code.",
    "MOTION DESIGN": "Kinetic typography, animation principles, and visual effects that bring still assets to life.",
    "UI / UX": "Intuitive user journeys, design systems, editorial layouts, and micro-interactions.",
    "CREATIVE DEVELOPMENT": "WebGL shaders, interactive 3D canvases, creative coding, and experimental animations.",
    "SOUND & AUDIO": "Bespoke audio mixing, atmospheric sound design, and impact foley that elevates video immersion.",
  };

  return (
    <section id="skills" className="section-padding relative border-t border-white/[0.06]">
      <Container>
        {/* Standardized Section Header */}
        <SectionHeader
          eyebrow="03 / CAPABILITIES"
          title="WHAT I DO"
          description="Disciplined creative services across video editing, motion design, and frontend development."
        />

        {/* Strict 3-Column Responsive Grid with Identical Card Heights & Padding */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((skill, index) => {
            const number = String(index + 1).padStart(2, "0");
            const desc =
              skillDescriptions[skill.title] ||
              "Delivering high-end execution and creative polish.";

            return (
              <div
                key={skill.title}
                className="group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#6c63ff]/40 transition-all duration-300 flex flex-col justify-between min-h-[320px] shadow-lg hover:shadow-[0_0_30px_rgba(108,99,255,0.08)]"
              >
                {/* Top: Metadata, Title, Description */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-mono font-bold text-[#818cf8]">
                      {number}
                    </span>
                    <span className="text-[0.65rem] font-mono tracking-widest text-[#666677] uppercase">
                      DISCIPLINE
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-3">
                    {skill.title}
                  </h3>

                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    {desc}
                  </p>
                </div>

                {/* Bottom: Structured Divider & Tool Tags */}
                <div className="pt-6 mt-6 border-t border-white/10">
                  <span className="text-[0.62rem] font-mono tracking-widest text-[#71717a] uppercase block mb-3">
                    TOOLS / SPECIALTIES
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {skill.details.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
