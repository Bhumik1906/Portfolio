import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import TransitionLink from "@/components/transitions/TransitionLink";
import SortingVisualizer from "@/components/playground/SortingVisualizer";
import CompoundSimulator from "@/components/playground/CompoundSimulator";
import AutomationFlowVisualizer from "@/components/playground/AutomationFlowVisualizer";

export const metadata: Metadata = {
  title: "Playground — Bhumik Shah",
  description:
    "Small interactive experiments exploring sorting algorithms, compound growth math, and RPA workflow automation.",
};

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navigation />

      <main className="pt-[104px] pb-20 gutter">
        <div className="max-w-[1040px] mx-auto">
          <TransitionLink
            href="/"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--violet-text)] mb-5"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Work Index</span>
          </TransitionLink>

          <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--violet-text)] mb-2">
            Experiments
          </p>
          <h1 className="font-display font-light text-[clamp(2.6rem,5.5vw,4.2rem)] tracking-[-0.035em] leading-[1.0] text-[var(--ink)]">
            Playground
          </h1>
          <p className="mt-4 text-base text-[var(--ink-secondary)] max-w-2xl leading-relaxed mb-12">
            Small educational demos exploring algorithms, financial math, and process automation. Kept separate from published software projects.
          </p>

          <div className="space-y-8">
            <SortingVisualizer />
            <CompoundSimulator />
            <AutomationFlowVisualizer />
          </div>
        </div>
      </main>
    </div>
  );
}
