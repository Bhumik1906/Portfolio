"use client";

import { useState } from "react";

type BinId = "plastic" | "paper" | "organic" | "ewaste";

interface WasteSample {
  name: string;
  emoji: string;
  bin: BinId;
  note: string;
}

const BINS: { id: BinId; label: string; color: string; key: string }[] = [
  { id: "plastic", label: "Plastic", color: "#60A5FA", key: "1" },
  { id: "paper", label: "Paper", color: "#FBBF24", key: "2" },
  { id: "organic", label: "Organic", color: "#4ADE80", key: "3" },
  { id: "ewaste", label: "E-Waste", color: "#A49AFF", key: "4" },
];

const SAMPLES: WasteSample[] = [
  { name: "Battery", emoji: "🔋", bin: "ewaste", note: "Dead batteries go to certified e-waste drop-offs to prevent leaks." },
  { name: "Banana peel", emoji: "🍌", bin: "organic", note: "Fruit peels break down naturally in compost or organic waste." },
  { name: "Newspaper", emoji: "📰", bin: "paper", note: "Clean, dry newspaper belongs in paper recycling." },
  { name: "Water bottle", emoji: "🍼", bin: "plastic", note: "PET bottles (#1) are widely accepted in plastic recycling." },
  { name: "Old phone", emoji: "📱", bin: "ewaste", note: "Electronics contain recoverable metals and hazardous parts." },
  { name: "Cardboard box", emoji: "📦", bin: "paper", note: "Clean cardboard goes in paper recycling — keep greasy parts out." },
];

export default function TrashDashMiniDemo() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<BinId | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const sample = SAMPLES[index];
  const isCorrect = choice === sample.bin;

  const handleChoose = (binId: BinId) => {
    if (choice !== null) return;
    setChoice(binId);
    setAnswered((a) => a + 1);
    if (binId === sample.bin) setScore((s) => s + 1);
  };

  const handleNext = () => {
    setChoice(null);
    setIndex((i) => (i + 1) % SAMPLES.length);
  };

  const handleReset = () => {
    setIndex(0);
    setChoice(null);
    setScore(0);
    setAnswered(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const match = BINS.find((b) => b.key === e.key);
    if (match && choice === null) {
      e.preventDefault();
      handleChoose(match.id);
    } else if (e.key === "Enter" && choice !== null && e.target === e.currentTarget) {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="TrashDash waste sorting sample — press keys 1 to 4 while focused"
      className="py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--violet-text)]"
    >
      <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--line)] mb-5">
        <div className="flex items-center gap-3.5">
          <span className="text-3xl leading-none" aria-hidden="true">
            {sample.emoji}
          </span>
          <div>
            <div className="text-base font-medium text-[var(--ink)]">
              {sample.name}
            </div>
            <div className="text-xs font-mono-tech text-[var(--ink-muted)]">
              Keys 1–4 when focused
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono-tech tabular-nums text-[var(--ink-secondary)]">
          <span>
            {score}/{answered} right
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="text-[var(--ink-secondary)] hover:text-[var(--violet-text)] underline underline-offset-4 min-h-[40px] inline-flex items-center"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {BINS.map((bin) => {
          const picked = choice === bin.id;
          const revealCorrect = choice !== null && bin.id === sample.bin;
          return (
            <button
              key={bin.id}
              type="button"
              onClick={() => handleChoose(bin.id)}
              disabled={choice !== null}
              className="min-h-[48px] px-4 py-2.5 border text-sm text-left transition-colors flex items-center justify-between gap-2 disabled:cursor-default"
              style={{
                borderColor: revealCorrect
                  ? "#6F63E9"
                  : picked && !isCorrect
                  ? "#EF4444"
                  : "var(--line-strong)",
                backgroundColor: revealCorrect
                  ? "rgba(111, 99, 233, 0.16)"
                  : picked && !isCorrect
                  ? "rgba(239, 68, 68, 0.14)"
                  : "var(--surface)",
                color: revealCorrect
                  ? "#A49AFF"
                  : picked && !isCorrect
                  ? "#FCA5A5"
                  : "var(--ink)",
              }}
            >
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: bin.color }}
                />
                <span className="font-medium">{bin.label}</span>
              </span>
              <span className="text-[0.68rem] font-mono-tech text-[var(--ink-muted)]">
                {bin.key}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="min-h-[44px] flex items-center justify-between gap-4">
        {choice ? (
          <>
            <p className="text-sm text-[var(--ink-secondary)] leading-snug">
              <strong
                style={{ color: isCorrect ? "#A49AFF" : "#FCA5A5" }}
              >
                {isCorrect ? "Correct. " : "Not quite. "}
              </strong>
              {sample.note}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-2 text-xs font-mono-tech text-[var(--violet-text)] hover:underline underline-offset-4 shrink-0"
            >
              Next →
            </button>
          </>
        ) : (
          <p className="text-xs font-mono-tech text-[var(--ink-muted)]">
            Verified sample data from TrashDash (4 bins · 16 items).
          </p>
        )}
      </div>
    </div>
  );
}
