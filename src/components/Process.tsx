"use client";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "DISCOVER",
      description:
        "Understand the core idea, audience emotions, and project objectives.",
    },
    {
      number: "02",
      title: "DESIGN",
      description:
        "Translate the vision into a distinct aesthetic direction and storyboard.",
    },
    {
      number: "03",
      title: "BUILD",
      description:
        "Edit, compose, animate, and develop the digital experience with precision.",
    },
    {
      number: "04",
      title: "REFINE",
      description:
        "Polish every detail, sound transition, and interaction until it feels right.",
    },
  ];

  return (
    <section id="process" className="section-padding relative border-t border-white/[0.06]">
      <Container>
        {/* Standardized Section Header */}
        <SectionHeader
          eyebrow="04 / METHODOLOGY"
          title="HOW I WORK"
          description="A structured four-stage workflow designed for clarity and creative execution."
        />

        {/* 4 Process Cards: Identical Widths, Identical Heights, Single Baseline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            return (
              <div
                key={step.number}
                className="group relative p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#6c63ff]/40 transition-all duration-300 flex flex-col justify-between min-h-[240px] shadow-lg hover:shadow-[0_0_30px_rgba(108,99,255,0.08)] overflow-hidden"
              >
                {/* Top Accent Progress Indicator */}
                <div className="absolute top-0 left-0 h-[2px] w-8 bg-[#6c63ff]/40 group-hover:w-full group-hover:bg-[#6c63ff] transition-all duration-500" />

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-2xl font-mono font-bold text-[#818cf8]">
                      {step.number}
                    </span>
                    <span className="text-[0.62rem] font-mono tracking-widest text-[#666677] uppercase">
                      PHASE
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white mb-3">
                    {step.title}
                  </h3>
                </div>

                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
