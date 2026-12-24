"use client";

import { educationItems } from "@/data/education";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function EducationSection() {
  const primary = educationItems.filter((e) => e.primary);
  const secondary = educationItems.filter((e) => !e.primary);

  return (
    <section
      id="education"
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <SectionHeader
          eyebrow="05 / EDUCATION"
          title="ACADEMIC BACKGROUND"
        />

        {/* Primary University Education */}
        <div className="space-y-8 mb-12">
          {primary.map((edu) => (
            <div
              key={edu.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 border-b border-white/10"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-mono text-[#6c63ff] tracking-[0.2em] uppercase block mb-2">
                  {edu.duration}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {edu.institution}
                </h3>
                <p className="text-sm text-[#8a8a99] mt-1">{edu.location}</p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-lg font-semibold text-white">
                  {edu.qualification}
                </p>
                <p className="text-sm text-[#cbd5e1] mt-1 mb-5">{edu.detail}</p>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div>
                    <span className="text-[0.68rem] font-mono tracking-[0.2em] text-[#71717a] uppercase block mb-2.5">
                      Relevant Coursework
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/10 text-[#cbd5e1] font-mono"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Compact Secondary Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {secondary.map((edu) => (
            <div
              key={edu.id}
              className="flex items-start justify-between gap-4 py-4 border-b border-white/[0.06]"
            >
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {edu.institution}
                </h4>
                <p className="text-xs text-[#94a3b8] mt-0.5">
                  {edu.qualification}
                </p>
              </div>
              {edu.score && (
                <span className="text-sm font-mono font-bold text-[#a5b4fc] shrink-0">
                  {edu.score}
                </span>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
