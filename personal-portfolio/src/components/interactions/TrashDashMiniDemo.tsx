"use client";

import { useEffect, useState } from "react";

type BinId = "plastic" | "paper" | "organic" | "ewaste";

interface WasteSample {
  name: string;
  emoji: string;
  bin: BinId;
  note: string;
}

const BINS: { id: BinId; label: string; color: string; key: string }[] = [
  { id: "plastic", label: "Plastic", color: "#3B82F6", key: "1" },
  { id: "paper", label: "Paper", color: "#F59E0B", key: "2" },
  { id: "organic", label: "Organic", color: "#22C55E", key: "3" },
  { id: "ewaste", label: "E-Waste", color: "#A855F7", key: "4" },
];

const SAMPLES: WasteSample[] = [
  { name: "Battery", emoji: "🔋", bin: "ewaste", note: "Dead batteries belong at certified e-waste drop-offs to prevent leaks." },
  { name: "Banana Peel", emoji: "🍌", bin: "organic", note: "Fruit peels break down naturally in compost / organic waste." },
  { name: "Newspaper", emoji: "📰", bin: "paper", note: "Clean dry newspaper belongs in paper recycling." },
  { name: "Water Bottle", emoji: "🍼", bin: "plastic", note: "PET bottles (#1) are widely accepted in plastic recycling." },
  { name: "Old Phone", emoji: "📱", bin: "ewaste", note: "Electronics contain recoverable metals and hazardous components." },
  { name: "Cardboard Box", emoji: "📦", bin: "paper", note: "Clean cardboard goes in paper recycling (keep greasy parts out)." },
];

export default function TrashDashMiniDemo() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<BinId | null>(null);

  const sample = SAMPLES[index];
  const isCorrect = choice === sample.bin;

  const handleNext = () => {
    setChoice(null);
    setIndex((i) => (i + 1) % SAMPLES.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey
      ) {
        return;
      }
      const match = BINS.find((b) => b.key === e.key);
      if (match && !choice) setChoice(match.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choice]);

  return (
    <div className="bg-[#07080A] border border-[#F4F1EA]/12 rounded-xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-[0.14em] text-[#E2B86B] block mb-1">
            Verified TrashDash Data · Keys 1–4
          </span>
          <h4 className="font-serif-display text-2xl text-[#F4F1EA] leading-tight">
            Which bin does this belong in?
          </h4>
        </div>
        <span className="text-[0.68rem] font-mono text-[#9BA3AF] shrink-0">
          {index + 1} / {SAMPLES.length}
        </span>
      </div>

      <div className="mb-4 px-4 py-3.5 rounded-lg bg-[#0E1015] border border-[#F4F1EA]/10 flex items-center gap-3.5">
        <span className="text-3xl" aria-hidden="true">
          {sample.emoji}
        </span>
        <div>
          <div className="text-sm font-semibold text-[#F4F1EA]">{sample.name}</div>
          <div className="text-xs text-[#9BA3AF]">Pick the matching bin below</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {BINS.map((bin) => {
          const picked = choice === bin.id;
          const revealCorrect = choice !== null && bin.id === sample.bin;
          return (
            <button
              key={bin.id}
              type="button"
              onClick={() => !choice && setChoice(bin.id)}
              disabled={choice !== null}
              className="px-3 py-2.5 rounded-lg border text-xs font-mono font-medium transition-all flex items-center justify-center gap-1.5 disabled:cursor-default"
              style={{
                backgroundColor: revealCorrect
                  ? "rgba(226, 184, 107, 0.16)"
                  : picked && !isCorrect
                  ? "rgba(239, 68, 68, 0.16)"
                  : "#0E1015",
                borderColor: revealCorrect
                  ? "#E2B86B"
                  : picked && !isCorrect
                  ? "#EF4444"
                  : "rgba(244,241,234,0.14)",
                color: revealCorrect
                  ? "#E2B86B"
                  : picked && !isCorrect
                  ? "#FCA5A5"
                  : "#F4F1EA",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: bin.color }}
              />
              <span>{bin.label}</span>
            </button>
          );
        })}
      </div>

      {choice && (
        <div className="pt-3 border-t border-[#F4F1EA]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <p className="text-[#CBD5E1]">
            <strong className={isCorrect ? "text-[#E2B86B]" : "text-red-400"}>
              {isCorrect ? "Correct — " : "Not quite — "}
            </strong>
            {sample.note}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="font-mono text-[#E2B86B] hover:underline underline-offset-4 shrink-0 self-start sm:self-center"
          >
            Next item →
          </button>
        </div>
      )}
    </div>
  );
}
