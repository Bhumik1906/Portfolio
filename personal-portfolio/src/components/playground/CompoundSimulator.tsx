"use client";

import { useMemo, useState } from "react";

export default function CompoundSimulator() {
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(10);

  const series = useMemo(() => {
    const pts: { year: number; invested: number; value: number }[] = [];
    const r = rate / 100 / 12;
    let bal = principal;
    let inv = principal;
    pts.push({ year: 0, invested: inv, value: bal });
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        bal = bal * (1 + r) + monthly;
        inv += monthly;
      }
      pts.push({ year: y, invested: Math.round(inv), value: Math.round(bal) });
    }
    return pts;
  }, [principal, monthly, rate, years]);

  const final = series[series.length - 1];
  const gain = final.value - final.invested;
  const maxVal = Math.max(1, final.value);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  const valuePath = series
    .map((p, i) => {
      const x = (i / Math.max(1, series.length - 1)) * 100;
      const y = 100 - (p.value / maxVal) * 90;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  const invPath = series
    .map((p, i) => {
      const x = (i / Math.max(1, series.length - 1)) * 100;
      const y = 100 - (p.invested / maxVal) * 90;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <div className="mb-6">
        <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
          Experiment 02 · Educational Illustration
        </span>
        <h3 className="font-display text-2xl font-bold text-[var(--ink)] mt-1">
          Compound Growth Simulator
        </h3>
        <p className="text-xs text-[var(--ink-secondary)] mt-1">
          Assumes constant monthly compounding. For learning only — not investment advice.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <label className="block">
          <span className="block text-[0.68rem] font-mono-tech text-[var(--ink-secondary)] mb-1">
            Starting (₹)
          </span>
          <input
            type="number"
            min={0}
            step={1000}
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value) || 0))}
            className="w-full h-10 px-3 rounded-lg bg-[var(--bg)] border border-[var(--line-strong)] font-mono-tech text-sm tabular-nums text-[var(--ink)]"
          />
        </label>

        <label className="block">
          <span className="block text-[0.68rem] font-mono-tech text-[var(--ink-secondary)] mb-1">
            Monthly SIP (₹)
          </span>
          <input
            type="number"
            min={0}
            step={500}
            value={monthly}
            onChange={(e) => setMonthly(Math.max(0, Number(e.target.value) || 0))}
            className="w-full h-10 px-3 rounded-lg bg-[var(--bg)] border border-[var(--line-strong)] font-mono-tech text-sm tabular-nums text-[var(--ink)]"
          />
        </label>

        <label className="block">
          <span className="block text-[0.68rem] font-mono-tech text-[var(--ink-secondary)] mb-1">
            Rate ({rate}% / yr)
          </span>
          <input
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-10 accent-[var(--accent)]"
          />
        </label>

        <label className="block">
          <span className="block text-[0.68rem] font-mono-tech text-[var(--ink-secondary)] mb-1">
            Horizon ({years} yrs)
          </span>
          <input
            type="range"
            min={1}
            max={30}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full h-10 accent-[var(--accent)]"
          />
        </label>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
          <span className="text-[0.62rem] font-mono-tech uppercase text-[var(--ink-muted)]">
            Invested
          </span>
          <div className="font-mono-tech text-sm sm:text-base font-semibold tabular-nums text-[var(--ink)] mt-0.5">
            {fmt(final.invested)}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
          <span className="text-[0.62rem] font-mono-tech uppercase text-[var(--ink-muted)]">
            Est. Gain
          </span>
          <div className="font-mono-tech text-sm sm:text-base font-semibold tabular-nums text-[var(--success)] mt-0.5">
            {fmt(gain)}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30">
          <span className="text-[0.62rem] font-mono-tech uppercase text-[var(--accent)]">
            Final Value
          </span>
          <div className="font-mono-tech text-sm sm:text-base font-bold tabular-nums text-[var(--ink)] mt-0.5">
            {fmt(final.value)}
          </div>
        </div>
      </div>

      {/* Clean SVG Chart */}
      <div className="h-[180px] p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <path d={invPath} fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          <path d={valuePath} fill="none" stroke="var(--accent)" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="mt-2 flex items-center justify-between text-[0.68rem] font-mono-tech text-[var(--ink-muted)]">
        <span>Year 0</span>
        <span className="flex items-center gap-4">
          <span>— Compounded Value</span>
          <span>-- Contributed Principal</span>
        </span>
        <span>Year {years}</span>
      </div>
    </div>
  );
}
