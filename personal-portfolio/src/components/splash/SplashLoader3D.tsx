"use client";

import { useEffect, useState } from "react";
import PrintersFlower from "@/components/brand/PrintersFlower";

const TORN_BOTTOM_LINE =
  "M1440 16 L1404 10 L1366 19 L1328 11 L1288 20 L1248 9 L1206 18 L1164 11 L1124 21 L1082 10 L1040 19 L998 9 L956 18 L914 11 L874 20 L832 10 L790 18 L748 11 L706 20 L664 10 L622 18 L580 11 L538 20 L496 9 L454 19 L412 11 L370 20 L328 10 L286 18 L244 10 L202 20 L160 9 L118 19 L76 11 L36 18 L0 12";

const TORN_EDGE = `M0 0 L1440 0 L${TORN_BOTTOM_LINE.slice(1)} Z`;

/**
 * Genuine CSS 3D opening screen played on every fresh open or browser refresh.
 * - Mounted in RootLayout so internal client-side route transitions do NOT replay it.
 * - Renders an articulated 3D rotating sketchbook folio cube (ivory + violet faces + fleuron).
 * - Lifts cleanly upward with a torn-paper bottom edge after ~1.35s and unmounts.
 * - Respects prefers-reduced-motion immediately.
 */
export default function SplashLoader3D() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }

    // Lock scroll briefly while the 3D folio spins in, always releasing cleanly
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const totalMs = 1280;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / totalMs);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
        document.body.style.overflow = prevOverflow;
      }
    };
    rafId = requestAnimationFrame(tick);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = prevOverflow;
    }, totalMs + 640);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const half = 54; // 108px × 108px 3D folio cube

  return (
    <div
      role="status"
      aria-label="Loading Bhumik Shah portfolio"
      className={`fixed inset-0 z-[500] flex flex-col no-print ${
        phase === "exiting" ? "splash-exit pointer-events-none" : ""
      }`}
    >
      <div className="flex-1 bg-[#080808] flex flex-col items-center justify-center gap-8 px-6 relative overflow-hidden">
        {/* Subtle studio radial highlight behind the 3D object */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[420px] h-[420px] rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(111,99,233,0.45) 0%, rgba(111,99,233,0) 70%)",
          }}
        />

        {/* Real CSS 3D Rotating Sketchbook Folio Cube */}
        <div
          aria-hidden="true"
          style={{ perspective: "1100px" }}
          className="relative z-10 w-[108px] h-[108px] flex items-center justify-center"
        >
          <div className="splash-cube-spin relative w-[108px] h-[108px]">
            {/* Front — Warm Ivory Cover with violet fleuron */}
            <div
              style={{ transform: `translateZ(${half}px)` }}
              className="splash-face paper-texture bg-[#F1EFE6] text-[#141417] border border-[#141417]/15 flex flex-col items-center justify-center gap-1.5 shadow-inner"
            >
              <PrintersFlower
                size={36}
                color="#6F63E9"
                secondaryColor="#4337BA"
                centerColor="#141417"
              />
              <span className="font-mono-tech text-[0.55rem] tracking-[0.18em] uppercase text-[#4C4B46]">
                BS · ED. 01
              </span>
            </div>

            {/* Back — Solid Signature Violet */}
            <div
              style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
              className="splash-face bg-[#6F63E9] text-[#F6F5F0] border border-white/20 flex items-center justify-center"
            >
              <PrintersFlower
                size={42}
                color="#F6F5F0"
                secondaryColor="#A49AFF"
                centerColor="#080808"
              />
            </div>

            {/* Right — Cool Slate Selected Work tone */}
            <div
              style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
              className="splash-face paper-texture bg-[#DCDDE5] text-[#111116] border border-[#111116]/15 flex flex-col items-center justify-center gap-1"
            >
              <span className="font-display font-semibold text-2xl tracking-[-0.04em]">
                BS
              </span>
              <span className="font-mono-tech text-[0.5rem] uppercase tracking-[0.16em] text-[#4337BA]">
                INDEX
              </span>
            </div>

            {/* Left — Near-black printed spine */}
            <div
              style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
              className="splash-face bg-[#141417] text-[#A49AFF] border border-[#6F63E9]/40 flex items-center justify-center"
            >
              <span className="font-mono-tech text-[0.56rem] tracking-[0.22em] uppercase -rotate-90 whitespace-nowrap">
                PDEU ’28
              </span>
            </div>

            {/* Top — Warm Ivory Paper Stack */}
            <div
              style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
              className="splash-face bg-[#E8E4D8] border border-[#141417]/15"
              aria-hidden="true"
            >
              <div className="w-full h-full flex flex-col justify-evenly px-3 opacity-30">
                <div className="h-px bg-[#141417]" />
                <div className="h-px bg-[#141417]" />
                <div className="h-px bg-[#141417]" />
                <div className="h-px bg-[#141417]" />
              </div>
            </div>

            {/* Bottom — Soft Violet Base */}
            <div
              style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
              className="splash-face bg-[#5448C8] border border-white/15"
            />
          </div>
        </div>

        {/* Minimal wordmark + live counter + hairline bar */}
        <div className="relative z-10 flex flex-col items-center gap-3 w-[220px]">
          <div className="w-full flex items-baseline justify-between gap-3">
            <span className="font-display font-medium text-sm tracking-[0.06em] uppercase text-[#F6F5F0]">
              Bhumik Shah
            </span>
            <span className="font-mono-tech text-[0.7rem] tabular-nums text-[#A49AFF]">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>

          <div className="w-full h-[2px] bg-white/12 overflow-hidden">
            <div
              className="h-full bg-[#6F63E9] transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="font-hand text-base text-[#BEBDB6]">
            unfolding the sketchbook…
          </span>
        </div>
      </div>

      {/* Organic torn bottom edge lifting away */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        className="w-full h-6 shrink-0 block"
      >
        <path d={TORN_EDGE} fill="#080808" />
        <path
          d={TORN_BOTTOM_LINE}
          fill="none"
          stroke="#6F63E9"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
