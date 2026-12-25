"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { usePerformance } from "@/components/performance/PerformanceContext";

interface InkPoint {
  x: number;
  y: number;
  t: number;
  width: number;
}

const MAX_POINTS = 26;
const TRAIL_LIFETIME_MS = 380;
const MAX_JUMP_PX = 260;

/**
 * Refined Violet Ink Trail + Stale-Proof Contextual Cursor Engine.
 * - Tracks pointerX/pointerY independently so scrolling WITHOUT moving the mouse
 *   immediately updates or clears the contextual cursor label via elementFromPoint().
 * - Never emits ink trail samples from scrolling alone.
 * - Resets stale samples on jumps, tab switches, blur, route changes, and pointer leave.
 * - Stops the requestAnimationFrame loop completely once the trail is empty.
 */
export default function InkCursor() {
  const pathname = usePathname();
  const { isTouchDevice, reducedMotion, cursorEnabled, effectiveQuality } =
    usePerformance();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const enabled =
    !isTouchDevice &&
    !reducedMotion &&
    cursorEnabled &&
    effectiveQuality !== "lite" &&
    !pathname.startsWith("/recruiter");

  // Clear stale label immediately on route changes
  useEffect(() => {
    const label = labelRef.current;
    if (label) {
      label.textContent = "";
      label.style.opacity = "0";
    }
  }, [pathname]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const label = labelRef.current;
    const dot = dotRef.current;
    if (!canvas || !label || !dot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points: InkPoint[] = [];
    let trailRaf = 0;
    let trailRunning = false;
    let ctxRaf = 0;
    let ctxScheduled = false;

    let pointerX = -999;
    let pointerY = -999;
    let pointerInside = false;
    let hasPrev = false;
    let lastX = 0;
    let lastY = 0;
    let currentLabel = "";

    const hideLabel = () => {
      if (currentLabel !== "") {
        currentLabel = "";
        label.textContent = "";
      }
      label.style.opacity = "0";
    };

    const clearTrail = () => {
      points.length = 0;
      hasPrev = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (trailRaf) {
        cancelAnimationFrame(trailRaf);
        trailRaf = 0;
      }
      trailRunning = false;
    };

    const recomputeCursorContext = () => {
      ctxScheduled = false;
      if (!pointerInside || document.hidden || pointerX < 0 || pointerY < 0) {
        dot.style.opacity = "0";
        hideLabel();
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (pointerX >= vw || pointerY >= vh) {
        dot.style.opacity = "0";
        hideLabel();
        return;
      }

      // All cursor overlay layers have pointer-events: none so elementFromPoint hits real content
      const hit = document.elementFromPoint(pointerX, pointerY) as HTMLElement | null;

      // Preserve native text cursor on inputs / editors
      if (
        !hit ||
        hit.closest("input, textarea, select, [contenteditable='true']")
      ) {
        dot.style.opacity = "0";
        hideLabel();
        return;
      }

      dot.style.opacity = "1";
      dot.style.transform = `translate3d(${pointerX - 3.5}px, ${pointerY - 3.5}px, 0)`;

      // Ignore any data-cursor inside folded / inert / hidden regions
      let node: HTMLElement | null = hit.closest("[data-cursor]") as HTMLElement | null;
      while (node && node.closest("[inert], [aria-hidden='true']")) {
        node = node.parentElement?.closest("[data-cursor]") as HTMLElement | null;
      }

      const nextLabel = node?.getAttribute("data-cursor") || "";
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        label.textContent = nextLabel;
      }

      if (!nextLabel) {
        label.style.opacity = "0";
        return;
      }

      label.style.opacity = "1";

      // Clamp label cleanly inside viewport edges
      const estW = Math.max(48, nextLabel.length * 9 + 18);
      const estH = 26;
      const tx = Math.min(vw - estW - 8, Math.max(8, pointerX + 16));
      const ty =
        pointerY - 34 < 8
          ? Math.min(vh - estH - 8, pointerY + 18)
          : pointerY - 34;

      label.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(-3deg)`;
    };

    const scheduleContextUpdate = () => {
      if (!ctxScheduled) {
        ctxScheduled = true;
        ctxRaf = requestAnimationFrame(recomputeCursorContext);
      }
    };

    const renderTrail = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (points.length > 0 && now - points[0].t > TRAIL_LIFETIME_MS) {
        points.shift();
      }

      if (points.length > 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < points.length - 1; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const next = points[i + 1];

          const age = now - curr.t;
          const life = Math.max(0, 1 - age / TRAIL_LIFETIME_MS);
          const taper = i / points.length;
          const alpha = life * taper * 0.72;
          if (alpha <= 0.01) continue;

          const mx1 = (prev.x + curr.x) * 0.5;
          const my1 = (prev.y + curr.y) * 0.5;
          const mx2 = (curr.x + next.x) * 0.5;
          const my2 = (curr.y + next.y) * 0.5;

          ctx.beginPath();
          ctx.moveTo(mx1, my1);
          ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2);
          ctx.strokeStyle = `rgba(111, 99, 233, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, curr.width * (0.3 + taper * 0.7));
          ctx.stroke();
        }
      }

      if (points.length > 0) {
        trailRaf = requestAnimationFrame(renderTrail);
      } else {
        trailRaf = 0;
        trailRunning = false;
      }
    };

    const startTrailLoop = () => {
      if (!trailRunning) {
        trailRunning = true;
        trailRaf = requestAnimationFrame(renderTrail);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || document.hidden) return;
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      pointerX = x;
      pointerY = y;
      pointerInside = true;

      if (hasPrev) {
        const dist = Math.hypot(x - lastX, y - lastY);
        // Prevent diagonal teleport lines across tab switches / re-entry
        if (dist > MAX_JUMP_PX) {
          points.length = 0;
        } else if (dist > 1.4) {
          const width = Math.min(4.2, Math.max(1.0, 1.05 + dist * 0.09));
          points.push({ x, y, t: now, width });
          if (points.length > MAX_POINTS) points.shift();
          startTrailLoop();
        }
      } else {
        points.push({ x, y, t: now, width: 1.1 });
        startTrailLoop();
      }

      lastX = x;
      lastY = y;
      hasPrev = true;
      scheduleContextUpdate();
    };

    // Scrolling updates label context WITHOUT emitting any ink trail samples!
    const onScrollOrLayout = () => {
      if (!pointerInside) return;
      scheduleContextUpdate();
    };

    const onLeave = () => {
      pointerInside = false;
      dot.style.opacity = "0";
      hideLabel();
      clearTrail();
    };

    const onVisibility = () => {
      if (document.hidden) {
        onLeave();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScrollOrLayout, { passive: true });
    window.addEventListener("resize", () => {
      resize();
      onScrollOrLayout();
    });
    window.addEventListener("click", onScrollOrLayout);
    window.addEventListener("transitionend", onScrollOrLayout);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(trailRaf);
      cancelAnimationFrame(ctxRaf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScrollOrLayout);
      window.removeEventListener("click", onScrollOrLayout);
      window.removeEventListener("transitionend", onScrollOrLayout);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[240] no-print"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full bg-[#6F63E9] ring-1 ring-[#F6F5F0]/75 transition-opacity duration-150 will-change-transform"
      />
      <div
        ref={labelRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 px-2 py-0.5 rounded-sm bg-[#6F63E9] text-[#F6F5F0] font-hand text-[0.95rem] leading-none shadow-md transition-opacity duration-120 will-change-transform whitespace-nowrap"
      />
    </div>
  );
}
