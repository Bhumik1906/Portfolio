import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Container from "@/components/ui/Container";
import SortingVisualizer from "@/components/playground/SortingVisualizer";
import CompoundSimulator from "@/components/playground/CompoundSimulator";
import AutomationFlowVisualizer from "@/components/playground/AutomationFlowVisualizer";

export const metadata: Metadata = {
  title: "Engineering Playground — Bhumik Shah",
  description:
    "Interactive educational experiments: sorting algorithm visualizer, compound growth simulator, and RPA automation workflow visualizer.",
};

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navigation />

      <main className="pt-[112px] pb-20">
        <Container className="max-w-[1100px]">
          <div className="mb-12">
            <Link
              href="/"
              className="text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 mb-5"
            >
              <span>← Back to portfolio</span>
            </Link>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)] mb-2">
              Digital Laboratory
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,3.8rem)] font-bold tracking-[-0.035em] leading-[1.02]">
              Engineering Playground
            </h1>
            <p className="mt-4 text-base text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
              Small, interactive educational experiments exploring algorithms, financial math, and process automation. Clearly separated from production applications.
            </p>
          </div>

          <div className="space-y-8">
            <SortingVisualizer />
            <CompoundSimulator />
            <AutomationFlowVisualizer />
          </div>
        </Container>
      </main>
    </div>
  );
}
