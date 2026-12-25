"use client";

import { useState } from "react";
import {
  PerformancePreference,
  usePerformance,
} from "@/components/performance/PerformanceContext";

const OPTIONS: { id: PerformancePreference; label: string; desc: string }[] = [
  { id: "auto", label: "Auto", desc: "Recommended — adapts to FPS" },
  { id: "ultra", label: "Ultra", desc: "Full 3D & smooth trail" },
  { id: "balanced", label: "Balanced", desc: "Optimized 3D & motion" },
  { id: "lite", label: "Lite", desc: "Minimal GPU & CPU usage" },
  { id: "reduced", label: "Reduced Motion", desc: "Essential animations only" },
];

export default function PerformanceControl() {
  const [open, setOpen] = useState(false);
  const { preference, effectiveTier, setPreference, measuredFps } =
    usePerformance();

  return (
    <div className="fixed bottom-4 right-4 z-[120] no-print">
      {open && (
        <div
          role="dialog"
          aria-label="Rendering quality settings"
          className="mb-2 w-64 rounded-xl bg-[var(--surface)] border border-[var(--line-strong)] shadow-[var(--shadow-lg)] p-3"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--line)]">
            <span className="text-[0.68rem] font-mono-tech uppercase tracking-[0.14em] text-[var(--accent)]">
              Render Engine
            </span>
            <span className="text-[0.65rem] font-mono-tech text-[var(--ink-secondary)]">
              {effectiveTier.toUpperCase()}
              {measuredFps ? ` · ${measuredFps} FPS` : ""}
            </span>
          </div>

          <div className="space-y-1">
            {OPTIONS.map((opt) => {
              const active = preference === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setPreference(opt.id);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex flex-col ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--ink)] border border-[var(--accent)]/40"
                      : "hover:bg-[var(--surface-elevated)] text-[var(--ink-secondary)] border border-transparent"
                  }`}
                >
                  <span className="text-xs font-medium text-[var(--ink)]">
                    {opt.label}
                  </span>
                  <span className="text-[0.65rem] text-[var(--ink-muted)]">
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Open visual performance settings"
        className="h-9 px-3 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] hover:border-[var(--accent)] text-[0.68rem] font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors inline-flex items-center gap-2 shadow-md"
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor:
              effectiveTier === "ultra" || effectiveTier === "balanced"
                ? "var(--success)"
                : effectiveTier === "lite"
                ? "var(--warning)"
                : "var(--ink-muted)",
          }}
        />
        <span>Quality: {preference === "auto" ? `Auto (${effectiveTier})` : preference}</span>
      </button>
    </div>
  );
}
