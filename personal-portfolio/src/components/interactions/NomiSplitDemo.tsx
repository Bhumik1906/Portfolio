"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  formatINRFromPaise,
  parseBillInput,
  splitBillInPaise,
} from "@/lib/splitBill";

interface NomiSplitDemoProps {
  variant?: "hero" | "case-study";
}

export default function NomiSplitDemo({
  variant = "case-study",
}: NomiSplitDemoProps) {
  const [rawAmount, setRawAmount] = useState("100");
  const [participants, setParticipants] = useState(3);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, []);

  const parsed = useMemo(() => parseBillInput(rawAmount), [rawAmount]);
  const result = useMemo(() => {
    if (!parsed.ok) return null;
    try {
      return splitBillInPaise(parsed.value, participants);
    } catch {
      return null;
    }
  }, [parsed, participants]);

  const pulseKey = result ? `${result.totalPaise}-${participants}` : "empty";

  const dynamicTitle = result
    ? `Split ${formatINRFromPaise(result.totalPaise)} across ${participants} people`
    : "Split a bill";

  const plainExplanation = useMemo(() => {
    if (!result) return null;
    if (result.totalPaise === 0) {
      return "A ₹0.00 bill splits to ₹0.00 each with no remainder.";
    }
    if (result.remainderPaise === 0) {
      return `Divides evenly — each person pays ${formatINRFromPaise(
        result.baseSharePaise
      )}.`;
    }
    const r = result.remainderPaise;
    const noun = r === 1 ? "paisa remains" : "paise remain";
    const recipients =
      r === 1 ? "Person 1 receives" : `People 1–${r} each receive`;
    return `${r} ${noun}. ${recipients} +1 paisa so the shares add up exactly to ${formatINRFromPaise(
      result.totalPaise
    )}.`;
  }, [result]);

  const useDiagram = Boolean(result && result.allocations.length <= 4);

  return (
    <figure
      ref={rootRef}
      id={variant === "hero" ? "nomi-demo" : "nomi-calculator"}
      aria-label="Interactive Nomi bill-splitting calculator"
      className="relative"
    >
      <style jsx>{`
        @keyframes travelViolet {
          0% {
            stroke-dashoffset: 100;
            opacity: 1;
          }
          85% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }
        .pulse-path {
          stroke-dasharray: 16 100;
          animation: travelViolet 0.78s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      <div className="flex items-baseline justify-between gap-4 mb-5">
        <div className="font-display text-xl sm:text-2xl font-normal leading-tight text-[var(--ink)] tabular-nums">
          {dynamicTitle}
        </div>
        <button
          type="button"
          onClick={() => {
            setRawAmount("100");
            setParticipants(3);
          }}
          className="text-xs font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--violet-text)] underline underline-offset-4 shrink-0 min-h-[44px] inline-flex items-center px-1"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <label className="block">
          <span className="block text-[0.7rem] font-mono-tech uppercase tracking-[0.14em] text-[var(--ink-secondary)] mb-1.5">
            Bill amount (₹)
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={rawAmount}
            onChange={(e) => setRawAmount(e.target.value)}
            placeholder="100.00"
            aria-invalid={!parsed.ok}
            aria-describedby={!parsed.ok ? "nomi-input-error" : undefined}
            className="w-full h-11 bg-transparent border-b border-[var(--line-strong)] focus:border-[var(--violet)] text-lg font-mono-tech tabular-nums text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors"
          />
        </label>

        <div>
          <span
            id="group-size-label"
            className="block text-[0.7rem] font-mono-tech uppercase tracking-[0.14em] text-[var(--ink-secondary)] mb-1.5"
          >
            Group size
          </span>
          <div
            className="h-11 flex items-center justify-between border-b border-[var(--line-strong)]"
            role="group"
            aria-labelledby="group-size-label"
          >
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.max(2, p - 1))}
              disabled={participants <= 2}
              aria-label="Remove one person"
              className="w-11 h-11 -ml-2 inline-flex items-center justify-center text-lg text-[var(--ink)] hover:text-[var(--violet-text)] disabled:opacity-30 transition-colors"
            >
              −
            </button>
            <span
              className="text-lg font-mono-tech tabular-nums text-[var(--ink)]"
              aria-live="polite"
            >
              {participants}
            </span>
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.min(12, p + 1))}
              disabled={participants >= 12}
              aria-label="Add one person"
              className="w-11 h-11 -mr-2 inline-flex items-center justify-center text-lg text-[var(--ink)] hover:text-[var(--violet-text)] disabled:opacity-30 transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {!parsed.ok && (
        <p id="nomi-input-error" role="alert" className="text-sm text-[#FCA5A5] mb-5">
          {parsed.error}
        </p>
      )}

      {result && useDiagram && (
        <div className="relative pl-7 py-1 mb-5">
          <svg
            aria-hidden="true"
            viewBox="0 0 28 100"
            preserveAspectRatio="none"
            className="absolute left-0 top-3 bottom-3 w-7 h-[calc(100%-1.5rem)] overflow-visible"
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="100"
              stroke="var(--line-strong)"
              strokeWidth="1"
            />
            {result.remainderPaise > 0 && !reducedMotion && isVisible && (
              <line
                key={pulseKey}
                x1="4"
                y1="0"
                x2="4"
                y2="100"
                pathLength={100}
                stroke="#6F63E9"
                strokeWidth="2.2"
                className="pulse-path"
              />
            )}
          </svg>

          <div className="flex items-baseline justify-between pb-3 mb-2 border-b border-[var(--line)] text-xs font-mono-tech text-[var(--ink-secondary)]">
            <span>Total</span>
            <span className="tabular-nums text-[var(--ink)] text-sm font-medium">
              {formatINRFromPaise(result.totalPaise)}
            </span>
          </div>

          <ul className="divide-y divide-[var(--line)]" aria-label="Share per person">
            {result.allocations.map((a) => (
              <li
                key={a.person}
                className="relative flex items-baseline justify-between py-2.5 gap-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[24px] top-1/2 w-4 h-[1px]"
                  style={{
                    backgroundColor: a.hasRemainder
                      ? "var(--violet)"
                      : "var(--line-strong)",
                  }}
                />
                {a.hasRemainder && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--violet)]"
                  />
                )}

                <span className="text-sm text-[var(--ink-secondary)] flex items-center gap-2">
                  <span>Person {a.person}</span>
                  {a.hasRemainder && (
                    <span className="text-[0.68rem] font-mono-tech text-[var(--violet-text)]">
                      +1 paisa
                    </span>
                  )}
                </span>

                <span
                  className={`font-mono-tech text-base sm:text-lg tabular-nums text-right min-w-[6.2rem] ${
                    a.hasRemainder
                      ? "text-[var(--violet-text)] font-medium"
                      : "text-[var(--ink)]"
                  }`}
                >
                  {a.formatted}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result && !useDiagram && (
        <div className="mb-5">
          <div className="flex items-baseline justify-between pb-2.5 mb-2 border-b border-[var(--line)] text-xs font-mono-tech text-[var(--ink-secondary)]">
            <span>{participants} people · Sum</span>
            <span className="tabular-nums text-[var(--ink)]">
              {formatINRFromPaise(
                result.allocations.reduce((acc, a) => acc + a.paise, 0)
              )}
            </span>
          </div>
          <ul
            aria-label="Share per person"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 py-1"
          >
            {result.allocations.map((a) => (
              <li
                key={a.person}
                className="flex items-baseline justify-between text-xs font-mono-tech py-1 border-b border-[var(--line)]"
              >
                <span className="text-[var(--ink-secondary)]">
                  P{a.person}
                  {a.hasRemainder ? " (+1p)" : ""}
                </span>
                <span
                  className={`tabular-nums ${
                    a.hasRemainder
                      ? "text-[var(--violet-text)] font-medium"
                      : "text-[var(--ink)]"
                  }`}
                >
                  {a.formatted}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {plainExplanation && (
        <p aria-live="polite" className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          {plainExplanation}
        </p>
      )}
      <figcaption className="mt-2.5 text-[0.7rem] font-mono-tech text-[var(--ink-muted)]">
        Nomi logic · runs locally in your browser (no login or data sent).
      </figcaption>
    </figure>
  );
}
