"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="h-9 px-3.5 rounded-full border border-[var(--line-strong)] hover:border-[var(--accent)] text-xs font-mono-tech text-[var(--ink)] transition-colors"
    >
      Print / Save PDF
    </button>
  );
}
