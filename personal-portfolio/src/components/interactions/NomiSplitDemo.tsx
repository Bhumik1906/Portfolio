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
    amountInput.trim() !== "" && Number.isFinite(parsedAmount) && parsedAmount >= 0 && parsedAmount <= 1000000;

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
    <div className="bg-[#FAF9F6] border border-[#111318]/12 rounded-xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-[0.14em] text-[#0F5C4D] block mb-1">
            Illustrative Demo · Integer Minor Units
          </span>
          <h4 className="font-serif-display text-2xl text-[#111318] leading-tight">
            How do three people split ₹100 exactly?
          </h4>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="text-[0.68rem] font-mono text-[#525866] hover:text-[#111318] underline underline-offset-4 shrink-0"
        >
          Reset
        </button>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <label className="block">
          <span className="text-[0.65rem] font-mono uppercase tracking-wider text-[#6B7280] block mb-1">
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
            className="w-full h-10 px-3 rounded-md bg-white border border-[#111318]/20 text-sm font-mono text-[#111318] focus:outline-none focus:border-[#0F5C4D] focus:ring-1 focus:ring-[#0F5C4D]"
          />
        </label>

        <div>
          <span className="text-[0.65rem] font-mono uppercase tracking-wider text-[#6B7280] block mb-1">
            Participants
          </span>
          <div className="h-10 flex items-center rounded-md bg-white border border-[#111318]/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.max(2, p - 1))}
              disabled={participants <= 2}
              aria-label="Decrease participants"
              className="w-10 h-full text-[#111318] hover:bg-[#F3F1EC] disabled:opacity-35 font-mono transition-colors"
            >
              −
            </button>
            <span className="flex-1 text-center text-sm font-mono font-medium text-[#111318]">
              {participants} people
            </span>
            <button
              type="button"
              onClick={() => setParticipants((p) => Math.min(12, p + 1))}
              disabled={participants >= 12}
              aria-label="Increase participants"
              className="w-10 h-full text-[#111318] hover:bg-[#F3F1EC] disabled:opacity-35 font-mono transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Output */}
      {!result ? (
        <p className="text-xs font-mono text-[#B91C1C] py-3">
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
                transition={{ duration: 0.18 }}
                className={`px-3 py-2.5 rounded-lg border text-xs font-mono flex items-center justify-between gap-2 ${
                  a.hasRemainder
                    ? "bg-[#E8F2EF] border-[#0F5C4D]/40 text-[#0F5C4D]"
                    : "bg-white border-[#111318]/10 text-[#111318]"
                }`}
              >
                <span className="text-[#525866]">P{a.person}</span>
                <span className="font-semibold">
                  {a.formatted}
                  {a.hasRemainder && <span className="ml-1 text-[0.58rem]">+1p</span>}
                </span>
              </motion.div>
            ))}
          </div>

          {result.allocations.length > 6 && (
            <p className="text-[0.68rem] font-mono text-[#6B7280] mb-3">
              + {result.allocations.length - 6} more participant
              {result.allocations.length - 6 > 1 ? "s" : ""} at{" "}
              {formatINRFromPaise(result.baseSharePaise)}
              {result.remainderPaise > 6 ? ` (${result.remainderPaise - 6} with +1p)` : ""}
            </p>
          )}

          <div className="pt-3 border-t border-[#111318]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#111318]">
              Sum:{" "}
              <strong>
                {formatINRFromPaise(
                  result.allocations.reduce((acc, a) => acc + a.paise, 0)
                )}
              </strong>{" "}
              <span className="text-[#0F5C4D]">(exact match)</span>
            </span>

            <button
              type="button"
              onClick={() => setShowTechNote((s) => !s)}
              className="text-[#0F5C4D] hover:underline underline-offset-4"
            >
              {showTechNote ? "Hide math note" : "Why this matters"}
            </button>
          </div>

          {showTechNote && (
            <p className="mt-3 p-3 rounded-lg bg-white border border-[#111318]/10 text-xs text-[#4B5262] leading-relaxed">
              In JavaScript, floating-point division like{" "}
              <code className="font-mono text-[#111318]">100 / 3</code> yields{" "}
              <code className="font-mono text-[#111318]">33.3333...</code>, which rounds to{" "}
              <code className="font-mono text-[#111318]">₹99.99</code> across three people.
              Converting to integer minor units ({" "}
              <code className="font-mono text-[#111318]">{result.totalPaise} paise</code>),
              taking <code className="font-mono text-[#111318]">floor</code>, and assigning the{" "}
              <code className="font-mono text-[#111318]">{result.remainderPaise}</code> remainder
              paisa deterministically guarantees zero drift.
            </p>
          )}
        </>
      )}
    </div>
  );
}
