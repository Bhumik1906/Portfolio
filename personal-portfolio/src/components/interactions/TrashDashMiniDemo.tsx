"use client";

import { useEffect, useState } from "react";

type BinId = "plastic" | "paper" | "organic" | "ewaste";

interface WasteSample {
  name: string;
  emoji: string;
  bin: BinId;
  note: string;
}

// Authentic categories and items verified from TrashDash source (main.js)
const BINS: { id: BinId; label: string; color: string; key: string }[] = [
  { id: "plastic", label: "Plastic", color: "#2563EB", key: "1" },
  { id: "paper", label: "Paper", color: "#D97706", key: "2" },
  { id: "organic", label: "Organic", color: "#16A34A", key: "3" },
  { id: "ewaste", label: "E-Waste", color: "#7C3AED", key: "4" },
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
      if (match && !choice) {
        setChoice(match.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choice]);

  return (
    <div className="bg-[#FAF9F6] border border-[#111318]/12 rounded-xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-[0.14em] text-[#1D4ED8] block mb-1">
            Verified TrashDash Data · Keys 1–4
          </span>
          <h4 className="font-serif-display text-2xl text-[#111318] leading-tight">
            Which bin does this belong in?
          </h4>
        </div>
        <span className="text-[0.68rem] font-mono text-[#6B7280] shrink-0">
          {index + 1} / {SAMPLES.length}
        </span>
      </div>

      {/* Item */}
      <div className="mb-4 px-4 py-3.5 rounded-lg bg-white border border-[#111318]/10 flex items-center gap-3.5">
        <span className="text-3xl" aria-hidden="true">
          {sample.emoji}
        </span>
        <div>
          <div className="text-sm font-semibold text-[#111318]">
            {sample.name}
          </div>
          <div className="text-xs text-[#6B7280]">
            Pick the matching bin below
          </div>
        </div>
      </div>

      {/* Bins */}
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
                  ? "#E8F2EF"
                  : picked && !isCorrect
                  ? "#FEF2F2"
                  : "#FFFFFF",
                borderColor: revealCorrect
                  ? "#0F5C4D"
                  : picked && !isCorrect
                  ? "#DC2626"
                  : "rgba(17,19,24,0.16)",
                color: revealCorrect
                  ? "#0F5C4D"
                  : picked && !isCorrect
                  ? "#B91C1C"
                  : "#111318",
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
        <div className="pt-3 border-t border-[#111318]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <p className="text-[#374151]">
            <strong className={isCorrect ? "text-[#0F5C4D]" : "text-[#B91C1C]"}>
              {isCorrect ? "Correct — " : "Not quite — "}
            </strong>
            {sample.note}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="font-mono text-[#0F5C4D] hover:underline underline-offset-4 shrink-0 self-start sm:self-center"
          >
            Next item →
          </button>
        </div>
      )}
    </div>
  );
}
