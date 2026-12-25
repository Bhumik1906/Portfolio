"use client";

import { useState } from "react";

interface FlowStep {
  id: string;
  label: string;
  detail: string;
  kind: "input" | "process" | "decision" | "output" | "exception";
}

const HAPPY_PATH: FlowStep[] = [
  { id: "in", label: "Receive Invoice", detail: "Email attachment / folder trigger detects a new PDF.", kind: "input" },
  { id: "ext", label: "Extract Fields", detail: "Bot parses vendor name, date, GST/tax, and total amount.", kind: "process" },
  { id: "val", label: "Validate Rules", detail: "Checks duplicate invoice IDs and required fields.", kind: "decision" },
  { id: "out", label: "Log & Notify", detail: "Writes clean row to ledger sheet and sends summary.", kind: "output" },
];

const EXCEPTION_PATH: FlowStep[] = [
  { id: "in", label: "Receive Invoice", detail: "Email attachment / folder trigger detects a new PDF.", kind: "input" },
  { id: "ext", label: "Extract Fields", detail: "Bot parses vendor name, date, GST/tax, and total amount.", kind: "process" },
  { id: "val", label: "Validation Failed", detail: "Missing tax ID or mismatched line-item sum detected.", kind: "exception" },
  { id: "out", label: "Route for Review", detail: "Moves file to exception queue and alerts a human reviewer.", kind: "output" },
];

export default function AutomationFlowVisualizer() {
  const [simulateException, setSimulateException] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const steps = simulateException ? EXCEPTION_PATH : HAPPY_PATH;
  const current = steps[activeIdx];

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
            Experiment 03 · Conceptual RPA Illustration
          </span>
          <h3 className="font-display text-2xl font-bold text-[var(--ink)] mt-1">
            Automation Workflow Visualizer
          </h3>
          <p className="text-xs text-[var(--ink-secondary)] mt-1">
            Illustrative invoice bot pattern showing happy path vs. exception handling (not confidential client data).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSimulateException((v) => !v);
            setActiveIdx(0);
          }}
          className="h-9 px-3.5 rounded-full border border-[var(--line-strong)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink)] transition-colors"
        >
          Mode: {simulateException ? "Exception Path" : "Happy Path"}
        </button>
      </div>

      {/* Connected node row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
        {steps.map((step, i) => {
          const active = i === activeIdx;
          const isExc = step.kind === "exception";
          return (
            <button
              key={`${step.id}-${simulateException}`}
              type="button"
              onClick={() => setActiveIdx(i)}
              className="p-4 rounded-xl border text-left transition-all"
              style={{
                borderColor: active
                  ? isExc
                    ? "var(--danger)"
                    : "var(--accent)"
                  : "var(--line)",
                backgroundColor: active
                  ? isExc
                    ? "rgba(248, 113, 113, 0.1)"
                    : "var(--accent-soft)"
                  : "var(--bg)",
              }}
            >
              <div className="flex items-center justify-between text-[0.62rem] font-mono-tech uppercase text-[var(--ink-muted)] mb-1.5">
                <span>Step 0{i + 1}</span>
                <span className={isExc ? "text-[var(--danger)]" : "text-[var(--accent)]"}>
                  {step.kind}
                </span>
              </div>
              <div className="text-sm font-semibold text-[var(--ink)]">
                {step.label}
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[0.65rem] font-mono-tech uppercase text-[var(--accent)]">
            Active Step: {current.label}
          </span>
          <p className="text-sm text-[var(--ink-secondary)] mt-1">
            {current.detail}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveIdx((i) => (i + 1) % steps.length)}
          className="h-9 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold shrink-0 self-start sm:self-center"
        >
          Step Forward →
        </button>
      </div>
    </div>
  );
}
