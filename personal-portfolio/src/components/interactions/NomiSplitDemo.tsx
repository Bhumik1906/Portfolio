"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { formatINRFromPaise, splitBillInPaise } from "@/lib/splitBill";

export default function NomiSplitDemo() {
  const [amountInput, setAmountInput] = useState("100");
  const [participants, setParticipants] = useState(3);
  const [showTechNote, setShowTechNote] = useState(false);

  const parsedAmount = Number(amountInput);
  const isValid =
    amountInput.trim() !== "" &&
    Number.isFinite(parsedAmount) &&
    parsedAmount >= 0 &&
    parsedAmount <= 1000000;

  const result = useMemo(() => {
    if (!isValid) return null;
    try {
      return splitBillInPaise(parsedAmount, participants);
    } catch {
      return null;
    }
  }, [isValid, parsedAmount, participants]);

  const handleReset = () => {
    setAmountInput("100");
    setParticipants(3);
  };

  return (
    <div className="bg-[#07080A] border border-[#F4F1EA]/12 rounded-xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-[0.14em] text-[#E2B86B] block mb-1">
            Illustrative Demo · Integer Minor Units
          </span>
          <h4 className="font-serif-display text-2xl text-[#F4F1EA] leading-tight">
            How do three people split ₹100 exactly?
          </h4>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-[0.68rem] font-mono text-[#9BA3AF] hover:text-[#F4F1EA] underline underline-offset-4 shrink-0"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <label className="block">
          <span className="text-[0.65rem] font-mono uppercase tracking-wider text-[#9BA3AF] block mb-1">
            Total Expense (₹)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={1000000}
            step="0.01"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            aria-label="Total expense in rupees"
            className="w-full h-10 px-3 rounded-md bg-[#0E1015] border border-[#F4F1EA]/15 text-sm font-mono text-[#F4F1EA] focus:outline-none focus:border-[#E2B86B]"
          />
        </label>

        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-wider text-[#9BA3AF] block mb-1">
            Participants
          </span>
          <div className="h-10 flex items-center rounded-md bg-[#0E1015] border border-[#F4F1EA]/15 overflow-hidden">
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.max(2, p - 1))}
              disabled={participants <= 2}
              aria-label="Decrease participants"
              className="w-10 h-full text-[#F4F1EA] hover:bg-[#F4F1EA]/10 disabled:opacity-30 font-mono transition-colors"
            >
              −
            </button>
            <span className="flex-1 text-center text-sm font-mono font-medium text-[#F4F1EA]">
              {participants} people
            </span>
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.min(12, p + 1))}
              disabled={participants >= 12}
              aria-label="Increase participants"
              className="w-10 h-full text-[#F4F1EA] hover:bg-[#F4F1EA]/10 disabled:opacity-30 font-mono transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {!result ? (
        <p className="text-xs font-mono text-red-400 py-3">
          Enter a non-negative amount up to ₹10,00,000.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {result.allocations.slice(0, 6).map((a) => (
              <motion.div
                key={`${a.person}-${a.paise}`}
                initial={{ opacity: 0.6, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`px-3 py-2.5 rounded-lg border text-xs font-mono flex items-center justify-between gap-2 ${
                  a.hasRemainder
                    ? "bg-[#E2B86B]/15 border-[#E2B86B]/50 text-[#E2B86B]"
                    : "bg-[#0E1015] border-[#F4F1EA]/10 text-[#F4F1EA]"
                }`}
              >
                <span className="text-[#9BA3AF]">P{a.person}</span>
                <span className="font-semibold">
                  {a.formatted}
                  {a.hasRemainder && <span className="ml-1 text-[0.58rem]">+1p</span>}
                </span>
              </motion.div>
            ))}
          </div>

          {result.allocations.length > 6 && (
            <p className="text-[0.68rem] font-mono text-[#9BA3AF] mb-3">
              + {result.allocations.length - 6} more at{" "}
              {formatINRFromPaise(result.baseSharePaise)}
              {result.remainderPaise > 6 ? ` (${result.remainderPaise - 6} with +1p)` : ""}
            </p>
          )}

          <div className="pt-3 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#F4F1EA]">
              Sum:{" "}
              <strong>
                {formatINRFromPaise(
                  result.allocations.reduce((acc, a) => acc + a.paise, 0)
                )}
              </strong>{" "}
              <span className="text-[#E2B86B]">(exact)</span>
            </span>

            <button
              type="button"
              onClick={() => setShowTechNote((s) => !s)}
              className="text-[#E2B86B] hover:underline underline-offset-4"
            >
              {showTechNote ? "Hide math note" : "Why this matters"}
            </button>
          </div>

          {showTechNote && (
            <p className="mt-3 p-3 rounded-lg bg-[#0E1015] border border-[#F4F1EA]/10 text-xs text-[#9BA3AF] leading-relaxed">
              Floating-point division like{" "}
              <code className="font-mono text-[#F4F1EA]">100 / 3</code> yields{" "}
              <code className="font-mono text-[#F4F1EA]">33.3333...</code>, which rounds to{" "}
              <code className="font-mono text-[#F4F1EA]">₹99.99</code> across three people.
              Converting to integer minor units (
              <code className="font-mono text-[#F4F1EA]">{result.totalPaise} paise</code>),
              flooring, and allocating the{" "}
              <code className="font-mono text-[#E2B86B]">{result.remainderPaise}</code> remainder
              paisa deterministically prevents drift.
            </p>
          )}
        </>
      )}
    </div>
  );
}
