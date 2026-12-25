"use client";

import { useEffect, useRef } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Scroll-driven physical 3-segment curved book page turn linking Hero -> Selected Work.
 * - Desktop only (>= 1024px, non-lite, non-reduced-motion); mobile uses clean native flow.
 * - Driven strictly by scroll progress (fully reversible upward & downward, zero scroll lock).
 * - Fixed left spine + 3 compounding cylindrical segments + dynamic cast shadow + reverse face.
 */
export default function PageTurnStage({
  hero,
}: {
  hero: React.ReactNode;
}) {
  const { reducedMotion, effectiveQuality } = usePerformance();
  const stageRef = useRef<HTMLDivElement>(null);
  const seg1Ref = useRef<HTMLDivElement>(null);
  const seg2Ref = useRef<HTMLDivElement>(null);
  const seg3Ref = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  const active = !reducedMotion && effectiveQuality !== "lite";

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const resetVisuals = () => {
      if (heroLayerRef.current) {
        heroLayerRef.current.style.transform = "";
        heroLayerRef.current.style.opacity = "";
      }
      if (seg1Ref.current) seg1Ref.current.style.transform = "rotateY(0deg)";
      if (seg2Ref.current) seg2Ref.current.style.transform = "rotateY(0deg)";
      if (seg3Ref.current) seg3Ref.current.style.transform = "rotateY(0deg)";
      if (shadowRef.current) shadowRef.current.style.opacity = "0";
      if (planeRef.current) {
        planeRef.current.style.opacity = "0";
        planeRef.current.style.transform = "";
      }
    };

    if (!active) {
      resetVisuals();
      return;
    }

    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      if (document.hidden || window.innerWidth < 1024) {
        resetVisuals();
        return;
      }

      const r = stage.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight * 0.45);
      // Turn progress across the Hero exit (0 = flat open Hero, 1 = page fully turned left)
      const p = clamp01(-r.top / total);
      const turn = easeInOutQuad(clamp01((p - 0.14) / 0.72));

      // Keep hero typography crisp at start, lift subtly & yield to turning sheet
      if (heroLayerRef.current) {
        const y = -p * 34;
        const op = clamp01(1 - (p - 0.35) / 0.48);
        heroLayerRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        heroLayerRef.current.style.opacity = op.toFixed(3);
      }

      // 3-segment cylindrical page curl around the left spine (compounding angles!)
      // Curves softly up to ~-135° total across the three hinged strips
      const curl = Math.sin(turn * Math.PI);
      const a1 = -(turn * 58 + curl * 10);
      const a2 = -(turn * 46 + curl * 18);
      const a3 = -(turn * 34 + curl * 22);

      if (seg1Ref.current) {
        seg1Ref.current.style.transform = `rotateY(${a1.toFixed(2)}deg)`;
        seg1Ref.current.style.opacity = p > 0.08 && p < 0.96 ? "1" : "0";
      }
      if (seg2Ref.current) {
        seg2Ref.current.style.transform = `rotateY(${a2.toFixed(2)}deg)`;
      }
      if (seg3Ref.current) {
        seg3Ref.current.style.transform = `rotateY(${a3.toFixed(2)}deg)`;
      }

      // Moving contact shadow darkening mid-turn
      if (shadowRef.current) {
        const sOp = curl * 0.55;
        shadowRef.current.style.opacity = sOp.toFixed(3);
        shadowRef.current.style.background = `linear-gradient(90deg, rgba(17,17,22,0.52) 0%, rgba(17,17,22,0.18) ${(
          (1 - turn) * 65 + 10
        ).toFixed(1)}%, rgba(17,17,22,0) 100%)`;
      }

      // Recurring hand-drawn paper airplane gliding gracefully during the turn
      if (planeRef.current) {
        const planeP = clamp01((p - 0.1) / 0.85);
        const px = -planeP * 260;
        const py = -Math.sin(planeP * Math.PI) * 90 + planeP * 180;
        const rot = -12 - planeP * 22;
        const op = planeP > 0.02 && planeP < 0.96 ? Math.sin(planeP * Math.PI) : 0;
        planeRef.current.style.opacity = op.toFixed(3);
        planeRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(
          1
        )}px, 0) rotate(${rot.toFixed(1)}deg)`;
      }
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [active]);

  return (
    <div ref={stageRef} className="relative bg-[var(--bg)]">
      {/* Underlying pale-grey peeking spine edge visible as page turns on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#DCDDE5]/18"
      />

      {/* Real accessible Hero content */}
      <div ref={heroLayerRef} className="relative z-10 will-change-transform">
        {hero}
      </div>

      {/* Desktop 3-segment curved turning paper overlay (strictly pointer-events-none, non-blocking) */}
      <div
        aria-hidden="true"
        style={{ perspective: "1800px", perspectiveOrigin: "0% 50%" }}
        className="hidden lg:block pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {/* Dynamic cast shadow falling onto the incoming page */}
        <div ref={shadowRef} className="absolute inset-0 opacity-0" />

        {/* Segment 1 — attached to fixed left book spine */}
        <div
          ref={seg1Ref}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: "34%",
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            opacity: 0,
          }}
          className="will-change-transform"
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background:
                "linear-gradient(90deg, rgba(241,239,230,0.0) 0%, rgba(111,99,233,0.14) 85%, rgba(111,99,233,0.22) 100%)",
            }}
            className="absolute inset-0 border-r border-white/10"
          />
          <div
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background:
                "linear-gradient(90deg, #E3DFD3 0%, #F1EFE6 80%, #DAD5C7 100%)",
            }}
            className="paper-texture absolute inset-0 border-l border-[#141417]/15 flex items-end p-8"
          >
            <span className="font-mono-tech text-[0.65rem] uppercase tracking-[0.18em] text-[#4C4B46]/55">
              Ch. 01 · Selected Work
            </span>
          </div>

          {/* Segment 2 — compound bend from Segment 1's right edge */}
          <div
            ref={seg2Ref}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "100%",
              width: "100%",
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(90deg, rgba(111,99,233,0.10) 0%, rgba(111,99,233,0.04) 100%)",
              }}
              className="absolute inset-0"
            />
            <div
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(90deg, #EFECE2 0%, #E7E3D7 85%, #D5D0C2 100%)",
              }}
              className="paper-texture absolute inset-0 flex items-center justify-center"
            >
              <div className="w-px h-3/5 bg-[#6F63E9]/25" />
            </div>

            {/* Segment 3 — outer right leading curl of the turning page */}
            <div
              ref={seg3Ref}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "100%",
                width: "100%",
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  background:
                    "linear-gradient(90deg, rgba(111,99,233,0.08) 0%, rgba(111,99,233,0.34) 100%)",
                }}
                className="absolute inset-0 border-r-4 border-[#6F63E9]"
              />
              <div
                style={{
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  background:
                    "linear-gradient(90deg, #DCDDE5 0%, #F1EFE6 100%)",
                }}
                className="paper-texture absolute inset-0 border-l-4 border-[#6F63E9]/70"
              />
            </div>
          </div>
        </div>

        {/* Recurring paper airplane launching softly during the page turn */}
        <div
          ref={planeRef}
          style={{ opacity: 0 }}
          className="absolute right-[18%] top-[28%] will-change-transform text-[#A49AFF]"
        >
          <svg width="56" height="44" viewBox="0 0 64 48" fill="none">
            <path
              d="M5 19 L58 6 L28 42 L23 25 L5 19 Z"
              fill="#F1EFE6"
              stroke="#6F63E9"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M58 6 L23 25" stroke="#6F63E9" strokeWidth="1.3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
