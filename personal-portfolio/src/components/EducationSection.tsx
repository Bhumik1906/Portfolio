"use client";

import { educationItems } from "@/data/education";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/effects/MotionReveal";
import TiltCard from "@/components/effects/TiltCard";

export default function EducationSection() {
  const primary = educationItems.filter((e) => e.primary);
  const secondary = educationItems.filter((e) => !e.primary);

  return (
    <section
      id="education"
      className="section-padding border-b border-[#F4F1EA]/10"
    >
      <Container>
        <MotionReveal>
          <SectionHeader
            eyebrow="05 / Education"
            title="Academic Background"
          />
        </MotionReveal>

        {primary.map((edu) => (
          <MotionReveal key={edu.id} delay={0.05}>
            <TiltCard
              intensity={2.5}
              className="bg-[#0E1015] border border-[#F4F1EA]/12 rounded-2xl p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-mono text-[#E2B86B] uppercase tracking-[0.16em] block mb-2">
                  {edu.duration}
                </span>
                <h3 className="font-serif-display text-3xl sm:text-4xl text-[#F4F1EA] leading-tight">
                  {edu.institution}
                </h3>
                <p className="text-sm text-[#9BA3AF] mt-1.5">{edu.location}</p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-lg font-semibold text-[#F4F1EA]">
                  {edu.qualification}
                </p>
                <p className="text-sm text-[#9BA3AF] mt-1 mb-6">{edu.detail}</p>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div>
                    <span className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#6B7280] block mb-2.5">
                      Relevant Academic Subjects
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs font-mono px-3 py-1.5 rounded bg-[#07080A] border border-[#F4F1EA]/10 text-[#CBD5E1]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </TiltCard>
          </MotionReveal>
        ))}

        {secondary.length > 0 && (
          <details className="mt-5 group">
            <summary className="cursor-pointer text-xs font-mono text-[#9BA3AF] hover:text-[#E2B86B] list-none inline-flex items-center gap-2 py-2">
              <span className="transition-transform group-open:rotate-90">▸</span>
              <span>Show secondary education</span>
            </summary>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
              {secondary.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-[#0E1015] border border-[#F4F1EA]/10 rounded-xl px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-[#F4F1EA]">
                      {edu.institution}
                    </h4>
                    <p className="text-xs text-[#9BA3AF] mt-0.5">
                      {edu.qualification}
                    </p>
                  </div>
                  {edu.score && (
                    <span className="font-serif-display text-2xl text-[#E2B86B] shrink-0">
                      {edu.score}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </details>
        )}
      </Container>
    </section>
  );
}
