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
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <SectionHeader
          eyebrow="05 / Education"
          title="Academic Background"
        />

        <div className="space-y-8 mb-10">
          {primary.map((edu) => (
            <div
              key={edu.id}
              className="bg-white border border-[#111318]/12 rounded-xl p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-mono text-[#0F5C4D] uppercase tracking-[0.14em] block mb-2">
                  {edu.duration}
                </span>
                <h3 className="font-serif-display text-3xl sm:text-4xl text-[#111318] leading-tight">
                  {edu.institution}
                </h3>
                <p className="text-sm text-[#6B7280] mt-1.5">{edu.location}</p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-lg font-semibold text-[#111318]">
                  {edu.qualification}
                </p>
                <p className="text-sm text-[#4B5262] mt-1 mb-6">{edu.detail}</p>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div>
                    <span className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#6B7280] block mb-2.5">
                      Relevant Coursework
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs font-mono px-3 py-1.5 rounded bg-[#F3F1EC] text-[#374151]"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((edu) => (
            <div
              key={edu.id}
              className="bg-white/70 border border-[#111318]/10 rounded-lg px-6 py-5 flex items-center justify-between gap-4"
            >
              <div>
                <h4 className="text-sm font-semibold text-[#111318]">
                  {edu.institution}
                </h4>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {edu.qualification}
                </p>
              </div>
              {edu.score && (
                <span className="font-serif-display text-2xl text-[#0F5C4D] shrink-0">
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
