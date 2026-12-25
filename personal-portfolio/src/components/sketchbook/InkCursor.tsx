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

const MAX_POINTS = 28;
const TRAIL_LIFETIME_MS = 420;

/**
 * Signature violet ink pen trail + subtle context-aware handwritten label.
 * - Canvas 2D with smooth quadratic Bézier interpolation and velocity-sensitive width.
 * - Stops the requestAnimationFrame loop immediately once the stroke fades.
 * - Disabled on touch devices, reduced motion, lite quality, /recruiter, or user toggle.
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
    let rafId = 0;
    let running = false;
    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;
    let currentLabel = "";

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Prune expired points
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
          ctx.lineWidth = Math.max(0.65, curr.width * (0.35 + taper * 0.65));
          ctx.stroke();
        }
      }

      if (points.length > 0) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (document.hidden) return;

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;
      const dx = hasMoved ? x - lastX : 0;
      const dy = hasMoved ? y - lastY : 0;
      const speed = Math.hypot(dx, dy);

      lastX = x;
      lastY = y;
      hasMoved = true;

      // Velocity-sensitive ink width: thin precise slow stroke, richer fast stroke
      const targetWidth = Math.min(4.4, Math.max(1.1, 1.15 + speed * 0.095));

      if (speed > 1.2 || points.length === 0) {
        points.push({ x, y, t: now, width: targetWidth });
        if (points.length > MAX_POINTS) points.shift();
        startLoop();
      }

      dot.style.opacity = "1";
      dot.style.transform = `translate3d(${x - 3.5}px, ${y - 3.5}px, 0)`;

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = cursorHost?.getAttribute("data-cursor") || "";

      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        label.textContent = nextLabel;
        label.style.opacity = nextLabel ? "1" : "0";
      }

      if (nextLabel) {
        label.style.transform = `translate3d(${x + 18}px, ${y - 30}px, 0) rotate(-4deg)`;
      }
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      label.style.opacity = "0";
      currentLabel = "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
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
        className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full bg-[#6F63E9] ring-1 ring-[#F6F5F0]/70 transition-opacity duration-150 will-change-transform"
      />
      <div
        ref={labelRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 px-2 py-0.5 rounded-sm bg-[#6F63E9] text-[#F6F5F0] font-hand text-[0.95rem] leading-none shadow-md transition-opacity duration-150 will-change-transform whitespace-nowrap"
      />
    </div>
  );
}
