"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/personal";
import PrintersFlower from "@/components/brand/PrintersFlower";
import TransitionLink from "@/components/transitions/TransitionLink";
import { usePerformance } from "@/components/performance/PerformanceContext";
import {
  BarcodeStamp,
  HandArrow,
  PaperPlaneSketch,
  SmileySticker,
} from "@/components/sketchbook/Illustrations";

const SESSION_KEY = "bhumik_living_sketchbook_v3";

// Explicit physical panel heights so trigonometric projection matches real geometry
const PANEL_A_H = 128; // Cover
const PANEL_B_H = 176; // Navigation (01/02/03)
const PANEL_C_H = 124; // Details (CSBS + barcode + sticker)
const PERF_H = 8;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Compute world-space hinge angles & exact projected height from normalized foldProgress:
 *   p = 0 -> compact single-panel accordion stack (~144px tall, NO empty sheet below!)
 *   p = 1 -> fully open accordion with subtle natural zigzag depth (-3° / +4°)
 */
function computeFoldGeometry(p: number) {
  const pB = easeOutCubic(clamp01(p / 0.72));
  const pC = easeOutCubic(clamp01((p - 0.24) / 0.76));

  // Local hinge angles relative to parent panel (degrees)
  const thetaB = -176 + pB * 173; // -176° (closed) -> -3° (open)
  const thetaC = 172 - pC * 168; // +172° (closed) -> +4° (open)

  const radB = (thetaB * Math.PI) / 180;
  const radBC = ((thetaB + thetaC) * Math.PI) / 180;

  // Exact world-space Y of each hinge below Panel A's top edge
  const yB = PANEL_A_H;
  const yC = yB + PANEL_B_H * Math.cos(radB);
  const yEnd = yC + PANEL_C_H * Math.cos(radBC);
  const lowestY = Math.max(yB, yC, yEnd);
  const totalHeight = Math.round(PERF_H + lowestY + PERF_H);

  // Soft crisp shadows when open, deep dramatic crease shading while folding
  const shadowB = Math.min(0.55, Math.abs(Math.sin(radB)) * 0.48 + (1 - pB) * 0.16);
  const shadowC = Math.min(0.55, Math.abs(Math.sin((thetaC * Math.PI) / 180)) * 0.48 + (1 - pC) * 0.14);

  const sheetRotZ = -4 + easeInOutCubic(p) * 2;
  const sheetRotY = 10 - easeInOutCubic(p) * 10;
  const sheetRotX = 6 - easeInOutCubic(p) * 6;

  return { pB, pC, thetaB, thetaC, totalHeight, shadowB, shadowC, sheetRotZ, sheetRotY, sheetRotX };
}

export default function WorkIndexGuide() {
  const { effectiveQuality, reducedMotion, isTouchDevice } = usePerformance();
  const isLite = reducedMotion || effectiveQuality === "lite";

  const wrapperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const hingeBRef = useRef<HTMLDivElement>(null);
  const hingeCRef = useRef<HTMLDivElement>(null);
  const shadowBRef = useRef<HTMLDivElement>(null);
  const shadowCRef = useRef<HTMLDivElement>(null);
  const botPerfRef = useRef<HTMLDivElement>(null);

  // High-frequency fold progress lives strictly in refs (zero React re-renders per frame!)
  const progressRef = useRef(1);
  const targetRef = useRef(1);
  const animRafRef = useRef(0);
  const tiltRef = useRef({ rx: 0, ry: 0, targetRx: 0, targetRy: 0 });
  const dragRef = useRef({
    mode: "none" as "none" | "tilt" | "fold",
    startX: 0,
    startY: 0,
    startProgress: 1,
    moved: false,
  });

  // Discrete React state ONLY for accessibility (inert / aria-expanded / button copy) & stickers
  const [isOpenA11y, setIsOpenA11y] = useState(true);
  const [stickerPop, setStickerPop] = useState(false);
  const [stampNote, setStampNote] = useState(false);
  const [flowerSpin, setFlowerSpin] = useState(false);
  const a11yOpenRef = useRef(true);

  const applyGeometry = useCallback((p: number) => {
    const g = computeFoldGeometry(p);
    const sheet = sheetRef.current;
    const spacer = spacerRef.current;
    const hingeB = hingeBRef.current;
    const hingeC = hingeCRef.current;
    const shadowB = shadowBRef.current;
    const shadowC = shadowCRef.current;
    const botPerf = botPerfRef.current;

    if (spacer) {
      spacer.style.height = `${g.totalHeight}px`;
    }
    if (sheet) {
      const rx = g.sheetRotX + tiltRef.current.rx;
      const ry = g.sheetRotY + tiltRef.current.ry;
      sheet.style.transform = `rotateZ(${g.sheetRotZ.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
    if (hingeB) {
      hingeB.style.transform = `rotateX(${g.thetaB.toFixed(2)}deg)`;
    }
    if (hingeC) {
      hingeC.style.transform = `rotateX(${g.thetaC.toFixed(2)}deg)`;
    }
    if (shadowB) {
      shadowB.style.opacity = g.shadowB.toFixed(3);
    }
    if (shadowC) {
      shadowC.style.opacity = g.shadowC.toFixed(3);
    }
    if (botPerf) {
      // Bottom perforated edge hides softly when folded tightly behind Panel A
      botPerf.style.opacity = g.pC > 0.25 ? "1" : "0";
    }

    const nextOpen = p >= 0.45;
    if (nextOpen !== a11yOpenRef.current) {
      a11yOpenRef.current = nextOpen;
      setIsOpenA11y(nextOpen);
    }
  }, []);

  const stopAnim = useCallback(() => {
    if (animRafRef.current) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }
  }, []);

  const animateTo = useCallback(
    (target: number, durationMs = 760) => {
      stopAnim();
      const clamped = clamp01(target);
      targetRef.current = clamped;

      if (isLite) {
        progressRef.current = clamped;
        applyGeometry(clamped);
        return;
      }

      const startP = progressRef.current;
      const startTime = performance.now();

      const step = (now: number) => {
        const t = clamp01((now - startTime) / durationMs);
        const eased = easeInOutCubic(t);
        const p = startP + (clamped - startP) * eased;
        progressRef.current = p;
        applyGeometry(p);

        if (t < 1) {
          animRafRef.current = requestAnimationFrame(step);
        } else {
          animRafRef.current = 0;
          progressRef.current = clamped;
          applyGeometry(clamped);
        }
      };

      animRafRef.current = requestAnimationFrame(step);
    },
    [applyGeometry, isLite, stopAnim]
  );

  // Sync initial geometry & once-per-session physical unfold entrance
  useEffect(() => {
    applyGeometry(1);
    if (typeof window === "undefined" || isLite) return;
    if (window.location.hash) return;

    const navEntry = performance.getEntriesByType?.(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type === "back_forward") return;

    let played = false;
    try {
      played = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }
    if (played) return;

    // Start compactly folded right as page mounts, then unfold sequentially (~1.1s)
    progressRef.current = 0;
    applyGeometry(0);
    const id = window.setTimeout(() => animateTo(1, 1080), 140);
    return () => {
      window.clearTimeout(id);
      stopAnim();
    };
  }, [applyGeometry, animateTo, isLite, stopAnim]);

  // Ensure open state immediately if user focuses into a hidden link or activates reduced motion
  useEffect(() => {
    if (isLite) {
      stopAnim();
      progressRef.current = 1;
      tiltRef.current = { rx: 0, ry: 0, targetRx: 0, targetRy: 0 };
      applyGeometry(1);
    }
  }, [isLite, applyGeometry, stopAnim]);

  // Pointer interactions: local hover tilt (±5°), drag tilt (±8°), and drag-to-fold handle
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || isTouchDevice || isLite) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-fold-handle]")) {
        dragRef.current = {
          mode: "fold",
          startX: e.clientX,
          startY: e.clientY,
          startProgress: progressRef.current,
          moved: false,
        };
        stopAnim();
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        return;
      }
      if (target?.closest("a, button")) return;
      dragRef.current = {
        mode: "tilt",
        startX: e.clientX,
        startY: e.clientY,
        startProgress: progressRef.current,
        moved: false,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const d = dragRef.current;
      if (d.mode === "fold") {
        const dy = e.clientY - d.startY;
        if (Math.abs(dy) > 4) d.moved = true;
        const nextP = clamp01(d.startProgress + dy / 220);
        progressRef.current = nextP;
        applyGeometry(nextP);
        return;
      }
      if (d.mode === "tilt") {
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;
        tiltRef.current.ry = Math.max(-8, Math.min(8, dx * 0.08));
        tiltRef.current.rx = Math.max(-8, Math.min(8, -dy * 0.08));
        applyGeometry(progressRef.current);
        return;
      }
      // Subtle local hover tilt (±5° max)
      const rect = wrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      tiltRef.current.ry = Math.max(-5, Math.min(5, (nx - 0.5) * 10));
      tiltRef.current.rx = Math.max(-5, Math.min(5, (0.5 - ny) * 10));
      applyGeometry(progressRef.current);
    };

    const onPointerUp = () => {
      const d = dragRef.current;
      if (d.mode === "fold") {
        if (d.moved) {
          animateTo(progressRef.current >= 0.45 ? 1 : 0, 420);
        }
        d.mode = "none";
        return;
      }
      if (d.mode === "tilt") {
        d.mode = "none";
        tiltRef.current.rx = 0;
        tiltRef.current.ry = 0;
        applyGeometry(progressRef.current);
      }
    };

    const onLeave = () => {
      if (dragRef.current.mode === "fold") return;
      dragRef.current.mode = "none";
      tiltRef.current.rx = 0;
      tiltRef.current.ry = 0;
      applyGeometry(progressRef.current);
    };

    wrapper.addEventListener("pointerdown", onPointerDown);
    wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    wrapper.addEventListener("pointerleave", onLeave);

    return () => {
      wrapper.removeEventListener("pointerdown", onPointerDown);
      wrapper.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      wrapper.removeEventListener("pointerleave", onLeave);
    };
  }, [isTouchDevice, isLite, applyGeometry, animateTo, stopAnim]);

  const toggleFold = () => {
    if (isLite) return;
    animateTo(progressRef.current >= 0.45 ? 0 : 1, 780);
  };

  const replayOpen = () => {
    if (isLite) return;
    stopAnim();
    progressRef.current = 0;
    applyGeometry(0);
    window.setTimeout(() => animateTo(1, 980), 80);
  };

  const handleKeyFold = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      animateTo(0, 620);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      animateTo(1, 720);
    }
  };

  const handleStickerClick = () => {
    setStickerPop(false);
    requestAnimationFrame(() => setStickerPop(true));
  };

  const handleFlowerClick = () => {
    setFlowerSpin(false);
    requestAnimationFrame(() => setFlowerSpin(true));
  };

  return (
    <div
      ref={wrapperRef}
      data-fold-state={isOpenA11y ? "open" : "folded"}
      className="paper-guide paper-stage relative w-full max-w-[392px] mx-auto lg:ml-auto lg:mr-0 pt-3 pb-2 px-2 select-none"
    >
      {/* Handwritten "pick a page" cue breathes cleanly in the left black margin */}
      <div
        aria-hidden="true"
        className={`hidden sm:flex items-center gap-1.5 absolute -left-[92px] top-[156px] -rotate-[12deg] text-[#A49AFF] z-20 pointer-events-none transition-opacity duration-300 ${
          isOpenA11y ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="font-hand text-[1.15rem] leading-none whitespace-nowrap">
          pick a page
        </span>
        <HandArrow direction="down-right" className="w-8 h-6 text-[#A49AFF]" />
      </div>

      {/* Physical washi tape anchoring the cover */}
      <div
        aria-hidden="true"
        className="washi-tape absolute top-1.5 left-8 w-16 h-5 -rotate-[10deg] z-40 pointer-events-none"
      />

      {/* Layout spacer — LITERALLY collapses to ~144px when folded, expands to ~466px when open */}
      <div
        ref={spacerRef}
        style={{ height: `${PERF_H + PANEL_A_H + PANEL_B_H + PANEL_C_H + PERF_H}px` }}
        className="relative w-full"
      >
        {/* 3D Accordion Document Root */}
        <div
          ref={sheetRef}
          data-cursor="Drag"
          style={{ transform: "rotateZ(-2deg)" }}
          className="paper-sheet absolute inset-x-0 top-0 z-10 w-full origin-top"
        >
          {/* Top perforated edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 10"
            preserveAspectRatio="none"
            className="w-full h-[8px] block -mb-[1px]"
          >
            <defs>
              <pattern
                id="guidePerfTop"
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
            <rect width="400" height="10" fill="url(#guidePerfTop)" />
          </svg>

          {/* ═══ PANEL A — COVER (FIXED HEIGHT, STANDS ALONE!) ═══ */}
          <div
            style={{
              height: `${PANEL_A_H}px`,
              backgroundColor: "var(--paper-1)",
              transformStyle: "preserve-3d",
            }}
            className="paper-panel paper-texture paper-edge-thickness relative z-30 px-6 pt-5 pb-4 text-[#141417] border-x border-[#141417]/12 shadow-[0_24px_48px_rgba(0,0,0,0.52)]"
          >
            {/* Interactive violet edition stamp */}
            <button
              type="button"
              onClick={() => setStampNote((s) => !s)}
              data-cursor="Peel"
              aria-label="Toggle edition stamp note"
              className="hero-sticker-in absolute -top-3 right-4 px-2.5 py-1 bg-[#6F63E9] hover:bg-[#5E52D8] text-[#F6F5F0] text-[0.62rem] font-mono-tech tracking-[0.12em] uppercase rotate-[4deg] shadow-md transition-transform hover:scale-105 cursor-pointer z-20"
            >
              {stampNote ? "Vadodara" : "Ed. 01"}
            </button>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[#4C4B46] mb-1.5">
                  {personalInfo.editionMark}
                </p>
                <h2 className="font-display text-[1.52rem] sm:text-[1.68rem] font-semibold tracking-[-0.03em] leading-[1.03] text-[#141417]">
                  Bhumik’s
                  <br />
                  Work Index
                </h2>
              </div>

              <PaperPlaneSketch className="mt-0.5 shrink-0 text-[#141417]/80 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1" />
            </div>

            {/* Subtle folded-stack paper thickness lips peeking beneath Cover when closed */}
            {!isOpenA11y && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[5px] inset-x-[4px] h-[6px] bg-[#E3DDD0] border-x border-b border-[#141417]/18 shadow-sm"
              />
            )}

            {/* ═══ HINGE B — PHYSICALLY ATTACHED TO PANEL A BOTTOM EDGE ═══ */}
            <div
              ref={hingeBRef}
              inert={!isOpenA11y ? true : undefined}
              aria-hidden={!isOpenA11y}
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                height: `${PANEL_B_H}px`,
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
                transform: "rotateX(-4deg)",
              }}
            >
              {/* PANEL B — FRONT FACE (Navigation) */}
              <div
                style={{
                  backgroundColor: "var(--paper-2)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                className="paper-texture absolute inset-0 px-6 pt-4 pb-3 border-t border-dashed border-[#141417]/28 border-x border-[#141417]/12 shadow-[0_20px_38px_rgba(0,0,0,0.42)]"
              >
                {/* Dynamic fold-dependent crease shadow */}
                <div
                  ref={shadowBRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14"
                  style={{
                    opacity: 0.08,
                    background:
                      "linear-gradient(180deg, rgba(14,14,18,0.52) 0%, rgba(14,14,18,0.16) 42%, rgba(14,14,18,0) 100%)",
                  }}
                />

                <div className="flex items-center justify-between mb-1.5 relative z-10">
                  <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[#4C4B46]">
                    Contents
                  </p>
                  <span className="font-hand text-[0.95rem] text-[#4337BA] leading-none">
                    open a chapter
                  </span>
                </div>

                <ul className="space-y-0 relative z-10">
                  <li>
                    <a
                      href="#work"
                      tabIndex={isOpenA11y ? 0 : -1}
                      data-cursor="View"
                      className="guide-link relative min-h-[44px] flex items-center justify-between px-2 -mx-2 text-[1.03rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
                    >
                      <span className="relative inline-flex items-center gap-2.5">
                        <span className="font-mono-tech text-[0.65rem] text-[#4337BA]">
                          01
                        </span>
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
                      </span>
                      <span className="font-mono-tech text-xs text-[#4C4B46]">
                        ↓
                      </span>
                    </a>
                  </li>

                  <li>
                    <TransitionLink
                      href="/playground"
                      tabIndex={isOpenA11y ? 0 : -1}
                      data-cursor="Play"
                      className="guide-link relative min-h-[44px] flex items-center justify-between px-2 -mx-2 text-[1.03rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
                    >
                      <span className="relative inline-flex items-center gap-2.5">
                        <span className="font-mono-tech text-[0.65rem] text-[#4337BA]">
                          02
                        </span>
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
                      </span>
                      <span className="font-mono-tech text-xs text-[#4C4B46]">
                        →
                      </span>
                    </TransitionLink>
                  </li>

                  <li>
                    <a
                      href={personalInfo.editingDeskUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isOpenA11y ? 0 : -1}
                      data-cursor="Open"
                      className="guide-link relative min-h-[44px] flex items-center justify-between px-2 -mx-2 text-[1.03rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
                    >
                      <span className="relative inline-flex items-center gap-2.5">
                        <span className="font-mono-tech text-[0.65rem] text-[#4337BA]">
                          03
                        </span>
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
                      </span>
                      <span className="font-mono-tech text-xs text-[#4C4B46]">
                        ↗
                      </span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* PANEL B — REVERSE FACE (Authentic folded ivory reverse stock) */}
              <div
                aria-hidden="true"
                style={{
                  transform: "rotateX(180deg)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  backgroundColor: "#DAD5C7",
                }}
                className="paper-texture absolute inset-0 border border-[#141417]/15 flex items-center justify-center"
              >
                <span className="font-mono-tech text-[0.6rem] uppercase tracking-[0.22em] text-[#4C4B46]/65">
                  Work Index · Reverse
                </span>
              </div>

              {/* ═══ HINGE C — PHYSICALLY ATTACHED TO PANEL B BOTTOM EDGE ═══ */}
              <div
                ref={hingeCRef}
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  height: `${PANEL_C_H}px`,
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  transform: "rotateX(6deg)",
                }}
              >
                {/* PANEL C — FRONT FACE (Degree, barcode, flower, peeling sticker) */}
                <div
                  style={{
                    backgroundColor: "var(--paper-3)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    position: "absolute",
                    inset: 0,
                  }}
                  className="paper-texture corner-curl absolute inset-0 px-6 pt-3.5 pb-3 border-t border-dashed border-[#141417]/28 border-x border-[#141417]/12 flex flex-col justify-between shadow-[0_24px_42px_rgba(0,0,0,0.44)]"
                >
                  <div
                    ref={shadowCRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-12"
                    style={{
                      opacity: 0.04,
                      background:
                        "linear-gradient(180deg, rgba(14,14,18,0.42) 0%, rgba(14,14,18,0.12) 40%, rgba(14,14,18,0) 100%)",
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.76rem] font-medium text-[#141417] leading-snug">
                        {personalInfo.degreeShort}
                      </p>
                      <p className="font-mono-tech text-[0.62rem] text-[#4C4B46] mt-0.5">
                        B.Tech · {personalInfo.universityShort} · {personalInfo.academicDuration}
                      </p>
                    </div>

                    <button
                      type="button"
                      tabIndex={isOpenA11y ? 0 : -1}
                      onClick={handleFlowerClick}
                      data-cursor="Bloom"
                      aria-label="Spin printer's flower"
                      className="shrink-0 p-1 cursor-pointer"
                    >
                      <PrintersFlower
                        size={22}
                        color="#6F63E9"
                        secondaryColor="#4337BA"
                        centerColor="#141417"
                        className={flowerSpin ? "flower-click-spin" : ""}
                      />
                    </button>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex flex-col gap-0.5">
                      <BarcodeStamp className="text-[#141417]" />
                      <span className="font-mono-tech text-[0.58rem] tracking-[0.14em] text-[#4C4B46]">
                        BS · 2024—2028 · IN
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={isOpenA11y ? 0 : -1}
                      onClick={handleStickerClick}
                      data-cursor="Peel"
                      aria-label="Tap smiley sticker"
                      style={{ ["--sticker-rot" as string]: "8deg" }}
                      className={`relative mr-4 rotate-[8deg] drop-shadow-md cursor-pointer transition-transform hover:scale-110 hover:-translate-y-0.5 ${
                        stickerPop ? "sticker-pop" : ""
                      }`}
                    >
                      <SmileySticker className="w-10 h-10" />
                    </button>
                  </div>

                  <span className="corner-curl-flap" aria-hidden="true" />
                </div>

                {/* PANEL C — REVERSE FACE */}
                <div
                  aria-hidden="true"
                  style={{
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    backgroundColor: "#CFC9BA",
                  }}
                  className="paper-texture absolute inset-0 border border-[#141417]/15"
                />

                {/* Bottom perforated edge attached cleanly inside Panel C front face */}
                <div
                  ref={botPerfRef}
                  aria-hidden="true"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="absolute inset-x-0 bottom-[-7px] pointer-events-none transition-opacity duration-200"
                >
                  <svg
                    viewBox="0 0 400 10"
                    preserveAspectRatio="none"
                    className="w-full h-[8px] block rotate-180"
                  >
                    <defs>
                      <pattern
                        id="guidePerfBot"
                        width="20"
                        height="10"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M0 10 L0 5 A5 5 0 0 1 10 5 A5 5 0 0 1 20 5 L20 10 Z"
                          fill="var(--paper-3)"
                        />
                      </pattern>
                    </defs>
                    <rect width="400" height="10" fill="url(#guidePerfBot)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Physical fold controls — sits cleanly RIGHT UNDERNEATH the real folded/open silhouette */}
      {!isLite && (
        <div className="mt-3 flex items-center justify-between gap-3">
          {/* Drag-to-fold tactile grip */}
          <button
            type="button"
            data-fold-handle
            onClick={toggleFold}
            onKeyDown={handleKeyFold}
            aria-expanded={isOpenA11y}
            data-cursor={isOpenA11y ? "Fold" : "Open"}
            className="text-[0.68rem] font-mono-tech text-[var(--ink-muted)] hover:text-[var(--violet-text)] inline-flex items-center gap-1.5 min-h-[34px] px-1 cursor-ns-resize transition-colors"
            title="Click or drag vertically to fold/unfold"
          >
            <span className="inline-block w-5 h-[2px] bg-current opacity-60 rounded-full" />
            <span>{isOpenA11y ? "fold" : "unfold"}</span>
          </button>

          <button
            type="button"
            onClick={isOpenA11y ? toggleFold : replayOpen}
            className="font-hand text-[1.1rem] text-[var(--ink-secondary)] hover:text-[var(--violet-text)] transition-colors min-h-[34px] px-1 cursor-pointer"
          >
            {isOpenA11y ? "fold it again ↻" : "open it up ↺"}
          </button>
        </div>
      )}
    </div>
  );
}
