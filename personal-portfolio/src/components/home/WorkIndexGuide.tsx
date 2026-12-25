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

const SESSION_KEY = "bhumik_sketchbook_unfolded_v2";

/**
 * Tactile three-panel accordion-fold printed document ("Bhumik's Work Index").
 * - Alternating real CSS 3D hinges (preserve-3d), crease shadows, paper grain,
 *   perforated top & bottom edges, washi tape, barcode graphic & peeling sticker.
 * - Entirely independent of every project title, logo, count, colour, and demo.
 * - Controlled pointer tilt (±5° hover, ±8° drag) + fold/unfold replay toggle.
 * - Interrupts gracefully on focus, click, or scroll.
 */
export default function WorkIndexGuide() {
  const { effectiveQuality, reducedMotion, isTouchDevice } = usePerformance();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Start open so SSR / no-JS / reduced motion / back-forward restoration stay legible
  const [foldState, setFoldState] = useState<"open" | "folded" | "unfolding">("open");
  const [stickerPop, setStickerPop] = useState(false);
  const [stampNote, setStampNote] = useState(false);
  const [flowerSpin, setFlowerSpin] = useState(false);

  const dragRef = useRef({ active: false, startX: 0, startY: 0, rotX: 0, rotY: 0 });
  const timerRef = useRef<number | null>(null);
  const timer2Ref = useRef<number | null>(null);

  const isLite = reducedMotion || effectiveQuality === "lite";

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
    if (isLite) {
      setFoldState("open");
      return;
    }
    setFoldState("folded");
    timerRef.current = window.setTimeout(() => {
      setFoldState("unfolding");
      timer2Ref.current = window.setTimeout(() => {
        setFoldState("open");
      }, 1250);
    }, 55);
  }, [isLite]);

  const toggleFold = () => {
    if (isLite) return;
    if (foldState === "folded") {
      triggerUnfold();
    } else {
      clearTimers();
      setFoldState("folded");
    }
  };

  // Play cinematic unfold once per session on fresh desktop visit
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isLite) return;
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

    const id = window.setTimeout(() => triggerUnfold(), 90);
    return () => {
      window.clearTimeout(id);
      clearTimers();
    };
    // Intentionally run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Controlled local tilt (±5° on hover, ±8° on drag) — zero React re-renders
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sheet = sheetRef.current;
    if (!wrapper || !sheet) return;

    if (isTouchDevice || isLite) {
      sheet.style.transform = "rotateZ(-2deg)";
      return;
    }

    const applyTransform = (rx: number, ry: number, smooth = true) => {
      sheet.style.transition = smooth
        ? "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)"
        : "transform 0.1s ease-out";
      sheet.style.transform = `rotateZ(-2deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if ((e.target as HTMLElement)?.closest("a, button")) return;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        rotX: 0,
        rotY: 0,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        const rotY = Math.max(-8, Math.min(8, dx * 0.08));
        const rotX = Math.max(-8, Math.min(8, -dy * 0.08));
        applyTransform(rotX, rotY, false);
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rotY = Math.max(-5, Math.min(5, (nx - 0.5) * 10));
      const rotX = Math.max(-5, Math.min(5, (0.5 - ny) * 10));
      applyTransform(rotX, rotY, false);
    };

    const onPointerUp = () => {
      if (dragRef.current.active) {
        dragRef.current.active = false;
        applyTransform(0, 0, true);
      }
    };

    const onLeave = () => {
      dragRef.current.active = false;
      applyTransform(0, 0, true);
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
  }, [isTouchDevice, isLite]);

  const isFolded = foldState === "folded";

  // Alternating accordion creases for believable physical fold geometry
  const middleHingeStyle: React.CSSProperties = {
    transformOrigin: "top center",
    transform: isFolded ? "rotateX(-76deg)" : "rotateX(0deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.62s cubic-bezier(0.22, 1, 0.36, 1) 0.14s"
        : isFolded
        ? "transform 0.42s cubic-bezier(0.4, 0, 0.2, 1)"
        : "transform 0.22s ease-out",
  };

  const lowerHingeStyle: React.CSSProperties = {
    transformOrigin: "top center",
    transform: isFolded ? "rotateX(106deg)" : "rotateX(0deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.66s cubic-bezier(0.22, 1, 0.36, 1) 0.38s"
        : isFolded
        ? "transform 0.36s cubic-bezier(0.4, 0, 0.2, 1)"
        : "transform 0.22s ease-out",
  };

  const sheetBaseStyle: React.CSSProperties = {
    transform: isFolded
      ? "rotateZ(-6.5deg) rotateY(16deg) rotateX(10deg) translateY(8px)"
      : "rotateZ(-2deg)",
    transition:
      foldState === "unfolding"
        ? "transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)"
        : isFolded
        ? "transform 0.48s cubic-bezier(0.4, 0, 0.2, 1)"
        : "transform 0.28s ease-out",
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
      onFocusCapture={interruptToOpen}
      data-cursor="Drag"
      className="paper-guide paper-stage relative w-full max-w-[396px] mx-auto lg:ml-auto lg:mr-0 py-2 px-2 select-none"
    >
      {/* Handwritten "pick a page" margin cue */}
      <div
        aria-hidden="true"
        className={`hidden sm:flex items-center gap-1.5 absolute -left-8 top-[44%] -translate-y-1/2 -rotate-[12deg] text-[#A49AFF] z-20 pointer-events-none transition-opacity duration-250 ${
          isFolded ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="font-hand text-[1.15rem] leading-none whitespace-nowrap">
          pick a page
        </span>
        <HandArrow direction="down-right" className="w-8 h-6 text-[#A49AFF]" />
      </div>

      {/* Physical washi tape anchoring top-left edge */}
      <div
        aria-hidden="true"
        className="washi-tape absolute top-2 left-8 w-16 h-5 -rotate-[10deg] z-30 pointer-events-none"
      />

      {/* Accordion-fold paper object */}
      <div
        ref={sheetRef}
        style={sheetBaseStyle}
        className="paper-sheet relative z-10 w-full drop-shadow-[0_32px_54px_rgba(0,0,0,0.62)]"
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

        {/* PANEL 1 — Top cover panel */}
        <div
          className="paper-panel paper-texture paper-edge-thickness px-6 pt-6 pb-5 text-[#141417] border-x border-[#141417]/12"
          style={{ backgroundColor: "var(--paper-1)" }}
        >
          {/* Interactive violet stamp / sticker */}
          <button
            type="button"
            onClick={() => setStampNote((s) => !s)}
            data-cursor="Fold"
            aria-label="Toggle edition stamp note"
            className="hero-sticker-in absolute -top-3 right-4 px-2.5 py-1 bg-[#6F63E9] hover:bg-[#5E52D8] text-[#F6F5F0] text-[0.62rem] font-mono-tech tracking-[0.12em] uppercase rotate-[4deg] shadow-md transition-transform hover:scale-105 cursor-pointer"
          >
            {stampNote ? "Vadodara" : "Ed. 01"}
          </button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[0.62rem] uppercase tracking-[0.16em] text-[#4C4B46] mb-1.5">
                {personalInfo.editionMark}
              </p>
              <h2 className="font-display text-[1.5rem] sm:text-[1.68rem] font-semibold tracking-[-0.03em] leading-[1.04] text-[#141417]">
                Bhumik’s
                <br />
                Work Index
              </h2>
            </div>

            <PaperPlaneSketch className="mt-1 shrink-0 text-[#141417]/80 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1" />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-5 paper-crease-bottom pointer-events-none"
          />

          {/* PANEL 2 — Hinged middle panel (01 / 02 / 03 ordinary HTML links) */}
          <div
            style={middleHingeStyle}
            className="paper-panel paper-texture -mx-6 mt-5 px-6 pt-5 pb-4 border-t border-dashed border-[#141417]/28"
          >
            <div
              className="absolute inset-x-0 top-0 h-10 paper-crease-top pointer-events-none"
              aria-hidden="true"
            />
            <div
              style={{ backgroundColor: "var(--paper-2)" }}
              className="absolute inset-0 -z-10"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between mb-2 relative z-10">
              <p className="font-mono-tech text-[0.6rem] uppercase tracking-[0.16em] text-[#4C4B46]">
                Contents
              </p>
              <span className="font-hand text-[0.95rem] text-[#4337BA] leading-none">
                open a chapter
              </span>
            </div>

            <ul className="space-y-1 relative z-10">
              <li>
                <a
                  href="#work"
                  data-cursor="View"
                  className="guide-link relative min-h-[48px] flex items-center justify-between px-2 -mx-2 text-[1.05rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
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
                  <span className="font-mono-tech text-xs text-[#4C4B46] transition-transform duration-200 group-hover:translate-x-0.5">
                    ↓
                  </span>
                </a>
              </li>

              <li>
                <TransitionLink
                  href="/playground"
                  data-cursor="Play"
                  className="guide-link relative min-h-[48px] flex items-center justify-between px-2 -mx-2 text-[1.05rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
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
                  <span className="font-mono-tech text-xs text-[#4C4B46]">→</span>
                </TransitionLink>
              </li>

              <li>
                <a
                  href={personalInfo.editingDeskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  className="guide-link relative min-h-[48px] flex items-center justify-between px-2 -mx-2 text-[1.05rem] font-medium text-[#141417] hover:text-[#4337BA] focus-visible:text-[#4337BA] hover:-translate-y-[1px] transition-all"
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
                  <span className="font-mono-tech text-xs text-[#4C4B46]">↗</span>
                </a>
              </li>
            </ul>

            {/* PANEL 3 — Hinged lower panel with barcode + peeling smiley sticker + corner curl */}
            <div
              style={lowerHingeStyle}
              className="paper-panel paper-texture corner-curl -mx-6 -mb-4 mt-4 px-6 pt-4 pb-5 border-t border-dashed border-[#141417]/28 flex flex-col gap-3"
            >
              <div
                className="absolute inset-x-0 top-0 h-8 paper-crease-top pointer-events-none"
                aria-hidden="true"
              />
              <div
                style={{ backgroundColor: "var(--paper-3)" }}
                className="absolute inset-0 -z-10"
                aria-hidden="true"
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

                {/* Clickable flower mark */}
                <button
                  type="button"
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

              <div className="relative z-10 flex items-center justify-between gap-3 pt-1">
                <div className="flex flex-col gap-0.5">
                  <BarcodeStamp className="text-[#141417]" />
                  <span className="font-mono-tech text-[0.58rem] tracking-[0.14em] text-[#4C4B46]">
                    BS · 2024—2028 · IN
                  </span>
                </div>

                {/* Playful peeling violet smiley sticker */}
                <button
                  type="button"
                  onClick={handleStickerClick}
                  data-cursor="Peel"
                  aria-label="Tap smiley sticker"
                  style={{ ["--sticker-rot" as string]: "8deg" }}
                  className={`relative -mb-2 mr-3 rotate-[8deg] drop-shadow-md cursor-pointer transition-transform hover:scale-110 ${
                    stickerPop ? "sticker-pop" : ""
                  }`}
                >
                  <SmileySticker className="w-10 h-10" />
                </button>
              </div>

              <span className="corner-curl-flap" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Bottom perforated edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 10"
          preserveAspectRatio="none"
          className="w-full h-[8px] block -mt-[1px] rotate-180"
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

      {/* Handwritten fold/unfold replay controls */}
      {!isLite && (
        <div className="mt-2.5 flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={toggleFold}
            className="font-hand text-[1.08rem] text-[var(--ink-secondary)] hover:text-[var(--violet-text)] transition-colors min-h-[34px] px-1 cursor-pointer"
          >
            {isFolded ? "open it up ↺" : "fold it again ↻"}
          </button>
        </div>
      )}
    </div>
  );
}
