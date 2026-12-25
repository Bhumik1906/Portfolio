"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import TransitionLink from "@/components/transitions/TransitionLink";
import { usePerformance } from "@/components/performance/PerformanceContext";

const SESSION_KEY = "bhumik_guide_unfolded_v1";

interface TrailPt {
  x: number;
  y: number;
  age: number;
}

/**
 * Tactile three-panel accordion-fold printed guide ("Bhumik's Work Index").
 * - Pure CSS perspective + nested preserve-3d hinges (zero Three.js runtime).
 * - Independent of every project title, logo, count, colour, and demo.
 * - First paint renders open & readable; unfolds once per session (~1.1s).
 * - Interrupts immediately on keyboard focus or interaction.
 * - Caps local pointer tilt at ±5° and renders a short violet pencil stroke
 *   near the guide only, stopping RAF the moment the stroke fades.
 */
export default function WorkIndexGuide() {
  const { effectiveMode, reducedMotion, isTouchDevice } = usePerformance();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const strokeCanvasRef = useRef<HTMLCanvasElement>(null);

  // Start open so SSR / no-JS / reduced motion / back-forward restoration stay legible
  const [foldState, setFoldState] = useState<"open" | "folded" | "unfolding">("open");
  const timerRef = useRef<number | null>(null);
  const timer2Ref = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (timer2Ref.current !== null) {
      window.clearTimeout(timer2Ref.current);
      timer2Ref.current = null;
    }
  };

  const interruptToOpen = useCallback(() => {
    clearTimers();
    setFoldState("open");
  }, []);

  const triggerUnfold = useCallback(() => {
    clearTimers();
    if (reducedMotion || effectiveMode === "static") {
      setFoldState("open");
      return;
    }
    setFoldState("folded");
    // Double RAF guarantees browser commits folded frame before animating open
    timerRef.current = window.setTimeout(() => {
      setFoldState("unfolding");
      timer2Ref.current = window.setTimeout(() => {
        setFoldState("open");
      }, 1150);
    }, 35);
  }, [reducedMotion, effectiveMode]);

  // Run once per session on fresh load (skip on hash deep links, back/forward, reduced motion, low power)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (reducedMotion || effectiveMode === "static") return;
    if (window.location.hash) return;

    const navEntry = performance.getEntriesByType?.(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type === "back_forward") return;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }
    if (alreadyPlayed) return;

    const id = window.setTimeout(() => triggerUnfold(), 60);
    return () => {
      window.clearTimeout(id);
      clearTimers();
    };
    // Intentionally run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Local pointer tilt (±5° max) + short violet pencil stroke near the guide only
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sheet = sheetRef.current;
    const canvas = strokeCanvasRef.current;
    if (!wrapper || !sheet || !canvas) return;

    if (isTouchDevice || reducedMotion || effectiveMode === "static") {
      sheet.style.transform = "rotateZ(-2.2deg)";
      return;
    }

    const ctx = canvas.getContext("2d");
    const points: TrailPt[] = [];
    const maxAge = 20;
    let rafId = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrapper.clientWidth;
      const h = wrapper.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawStroke = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, wrapper.clientWidth, wrapper.clientHeight);
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age >= maxAge) points.splice(i, 1);
      }
      if (points.length > 1) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const life = 1 - p1.age / maxAge;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(111, 99, 233, ${life * 0.55})`;
          ctx.lineWidth = Math.max(0.8, life * 2.2);
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }
      if (points.length > 0) {
        rafId = requestAnimationFrame(drawStroke);
      } else {
        running = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = wrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      // Cap tilt strictly at ±5 degrees per axis
      const rotY = Math.max(-5, Math.min(5, (nx - 0.5) * 10));
      const rotX = Math.max(-5, Math.min(5, (0.5 - ny) * 10));
      sheet.style.transition = "transform 0.12s ease-out";
      sheet.style.transform = `rotateZ(-2.2deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      // Skip pencil stroke directly over interactive text links
      const target = e.target as HTMLElement | null;
      if (!target?.closest("a, button")) {
        points.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          age: 0,
        });
        if (points.length > 18) points.shift();
        if (!running) {
          running = true;
          rafId = requestAnimationFrame(drawStroke);
        }
      }
    };

    const onLeave = () => {
      sheet.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)";
      sheet.style.transform = "rotateZ(-2.2deg) rotateX(0deg) rotateY(0deg)";
    };

    wrapper.addEventListener("pointermove", onMove, { passive: true });
    wrapper.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      wrapper.removeEventListener("pointermove", onMove);
      wrapper.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [isTouchDevice, reducedMotion, effectiveMode]);

  const isFolded = foldState === "folded";

  // Nested hinge transforms — keep text readable while showing real 3D accordion fold
  const middleHingeStyle: React.CSSProperties = {
    transformOrigin: "top center",
    transform: isFolded ? "rotateX(-78deg)" : "rotateX(0deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.12s"
        : isFolded
        ? "none"
        : "transform 0.2s ease-out",
  };

  const lowerHingeStyle: React.CSSProperties = {
    transformOrigin: "top center",
    transform: isFolded ? "rotateX(118deg)" : "rotateX(0deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.38s"
        : isFolded
        ? "none"
        : "transform 0.2s ease-out",
  };

  const sheetBaseStyle: React.CSSProperties = {
    transform: isFolded
      ? "rotateZ(-5.5deg) rotateY(14deg) rotateX(6deg)"
      : "rotateZ(-2.2deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 0.25s ease-out",
  };

  return (
    <div
      ref={wrapperRef}
      onFocusCapture={interruptToOpen}
      onPointerDownCapture={interruptToOpen}
      className="paper-guide paper-stage relative w-full max-w-[390px] mx-auto lg:ml-auto lg:mr-0 py-4 px-2 select-none"
    >
      {/* Short violet pencil stroke canvas confined strictly to the guide */}
      <canvas
        ref={strokeCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
      />

      {/* Accordion-fold paper object */}
      <div
        ref={sheetRef}
        style={sheetBaseStyle}
        className="paper-sheet relative z-10 w-full drop-shadow-[0_28px_48px_rgba(0,0,0,0.55)]"
      >
        {/* Top perforated edge accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 10"
          preserveAspectRatio="none"
          className="w-full h-[8px] block -mb-[1px]"
        >
          <defs>
            <pattern
              id="guidePerf"
              width="20"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 10 L0 5 A5 5 0 0 1 10 5 A5 5 0 0 1 20 5 L20 10 Z"
                fill="var(--paper-1)"
              />
            </pattern>
          </defs>
          <rect width="400" height="10" fill="url(#guidePerf)" />
        </svg>

        {/* PANEL 1 — Top cover panel */}
        <div
          className="paper-panel paper-texture px-6 pt-6 pb-5 text-[#141416] border-x border-[#141416]/10"
          style={{ backgroundColor: "var(--paper-1)" }}
        >
          {/* Irregular violet stamp / sticker */}
          <span
            aria-hidden="true"
            className="absolute -top-2.5 right-4 px-2.5 py-1 bg-[#6F63E9] text-[#F6F5F0] text-[0.62rem] font-mono-tech tracking-[0.12em] uppercase rotate-[3.5deg] shadow-sm"
          >
            Ed. 01
          </span>

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[#4C4B47] mb-1.5">
                {personalInfo.editionMark}
              </p>
              <h2 className="font-display text-[1.45rem] sm:text-[1.6rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#141416]">
                Bhumik’s
                <br />
                Work Index
              </h2>
            </div>

            {/* Tiny original paper plane line drawing */}
            <svg
              aria-hidden="true"
              width="48"
              height="40"
              viewBox="0 0 56 44"
              fill="none"
              className="mt-2 shrink-0 text-[#141416]/75"
            >
              <path
                d="M4 18L50 6L24 38L21 24L4 18Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M50 6L21 24"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path
                d="M4 32C8 30 11 33 14 29"
                stroke="#6F63E9"
                strokeWidth="1.2"
                strokeDasharray="2 3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* PANEL 2 — Hinged middle panel (ordinary HTML links) */}
          <div
            style={middleHingeStyle}
            className="paper-panel paper-texture -mx-6 mt-5 px-6 pt-5 pb-4 border-t border-dashed border-[#141416]/25"
          >
            <div
              className="absolute inset-0 paper-crease-shadow pointer-events-none"
              aria-hidden="true"
            />
            <div
              style={{ backgroundColor: "var(--paper-2)" }}
              className="absolute inset-0 -z-10"
              aria-hidden="true"
            />

            <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[#4C4B47] mb-2">
              Open a chapter
            </p>

            <ul className="space-y-1 relative z-10">
              <li>
                <a
                  href="#work"
                  className="guide-link relative min-h-[46px] flex items-center justify-between px-2 -mx-2 text-[1.08rem] font-medium text-[#141416] hover:text-[#4337BA] focus-visible:text-[#4337BA] transition-colors"
                >
                  <span className="relative inline-flex items-center">
                    <span>Projects</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 44"
                      fill="none"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)]"
                    >
                      <path
                        className="pen-circle-path"
                        pathLength={100}
                        d="M14 26 C10 10, 44 5, 86 9 C114 12, 118 27, 94 35 C66 42, 19 38, 12 24 C10 19, 18 14, 30 12"
                        stroke="#6F63E9"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="font-mono-tech text-xs text-[#4C4B47]">↓</span>
                </a>
              </li>

              <li>
                <TransitionLink
                  href="/playground"
                  className="guide-link relative min-h-[46px] flex items-center justify-between px-2 -mx-2 text-[1.08rem] font-medium text-[#141416] hover:text-[#4337BA] focus-visible:text-[#4337BA] transition-colors"
                >
                  <span className="relative inline-flex items-center">
                    <span>Playground</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 140 44"
                      fill="none"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)]"
                    >
                      <path
                        className="pen-circle-path"
                        pathLength={100}
                        d="M14 27 C8 12, 48 5, 102 9 C130 12, 136 28, 108 36 C74 42, 20 38, 13 23 C12 18, 22 13, 35 12"
                        stroke="#6F63E9"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="font-mono-tech text-xs text-[#4C4B47]">→</span>
                </TransitionLink>
              </li>

              <li>
                <a
                  href={personalInfo.editingDeskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="guide-link relative min-h-[46px] flex items-center justify-between px-2 -mx-2 text-[1.08rem] font-medium text-[#141416] hover:text-[#4337BA] focus-visible:text-[#4337BA] transition-colors"
                >
                  <span className="relative inline-flex items-center">
                    <span>Editing desk</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 150 44"
                      fill="none"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)]"
                    >
                      <path
                        className="pen-circle-path"
                        pathLength={100}
                        d="M14 27 C9 11, 52 5, 112 9 C140 12, 146 27, 116 36 C82 42, 22 39, 13 24 C12 19, 21 13, 36 12"
                        stroke="#6F63E9"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="font-mono-tech text-xs text-[#4C4B47]">↗</span>
                </a>
              </li>
            </ul>

            {/* PANEL 3 — Hinged lower panel */}
            <div
              style={lowerHingeStyle}
              className="paper-panel paper-texture -mx-6 -mb-4 mt-4 px-6 py-4 border-t border-dashed border-[#141416]/25 flex items-center justify-between gap-4"
            >
              <div
                className="absolute inset-0 paper-crease-shadow pointer-events-none"
                aria-hidden="true"
              />
              <div
                style={{ backgroundColor: "var(--paper-3)" }}
                className="absolute inset-0 -z-10"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-xs font-medium text-[#141416] leading-snug">
                  {personalInfo.degreeShort}
                </p>
                <p className="font-mono-tech text-[0.62rem] text-[#4C4B47] mt-0.5">
                  B.Tech · {personalInfo.universityShort} · {personalInfo.academicDuration}
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 shrink-0">
                <span className="font-hand text-sm text-[#4337BA] -rotate-6">
                  fold
                </span>
                <PrintersFlower
                  size={22}
                  color="#6F63E9"
                  secondaryColor="#4337BA"
                  centerColor="#141416"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet optional replay action */}
      {effectiveMode !== "static" && !reducedMotion && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={triggerUnfold}
            className="text-[0.7rem] font-mono-tech text-[var(--ink-muted)] hover:text-[var(--violet-text)] underline underline-offset-4 transition-colors min-h-[36px] px-1"
          >
            fold it again
          </button>
        </div>
      )}
    </div>
  );
}
