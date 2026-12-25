"use client";

import { useEffect, useRef } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

interface PoolParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
}

/**
 * Adaptive cursor + bounded object-pool mouse trail.
 * - Zero React state updates per frame.
 * - Stops requestAnimationFrame cleanly when trail fades out and cursor is idle.
 * - Disabled on touch devices, minimal/reduced modes, and hidden tabs.
 */
export default function AdaptiveCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const { effectiveTier, isTouchDevice, isTabVisible } = usePerformance();

  const enabled =
    !isTouchDevice &&
    isTabVisible &&
    (effectiveTier === "ultra" || effectiveTier === "balanced");

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!canvas || !dot || !ring || !labelEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, effectiveTier === "ultra" ? 2 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pre-allocated bounded particle pool (reused, zero GC churn)
    const poolSize = effectiveTier === "ultra" ? 44 : 24;
    const pool: PoolParticle[] = Array.from({ length: poolSize }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      age: 0,
      maxAge: 24,
      size: 2,
    }));
    let poolCursor = 0;

    let mx = -100;
    let my = -100;
    let lastMx = -100;
    let lastMy = -100;
    let rx = -100;
    let ry = -100;
    let activeLabel = "";
    let hasMoved = false;
    let rafId = 0;
    let running = false;

    const spawn = (x: number, y: number, vx: number, vy: number) => {
      const p = pool[poolCursor];
      poolCursor = (poolCursor + 1) % poolSize;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = vx * 0.08 + (Math.random() - 0.5) * 0.4;
      p.vy = vy * 0.08 + (Math.random() - 0.5) * 0.4;
      p.age = 0;
      p.maxAge = effectiveTier === "ultra" ? 24 : 16;
      p.size = Math.min(3.5, 1.4 + Math.hypot(vx, vy) * 0.03);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      const trailRGB = isLight ? "29, 86, 184" : "94, 163, 255";

      let aliveCount = 0;
      for (let i = 0; i < poolSize; i++) {
        const p = pool[i];
        if (!p.active) continue;
        p.age += 1;
        if (p.age >= p.maxAge) {
          p.active = false;
          continue;
        }
        aliveCount += 1;
        p.x += p.vx;
        p.y += p.vy;
        const life = 1 - p.age / p.maxAge;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${trailRGB}, ${life * 0.42})`;
        ctx.fill();
      }

      if (hasMoved) {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }

      const ringSettled = Math.abs(mx - rx) < 0.25 && Math.abs(my - ry) < 0.25;
      if (aliveCount > 0 || !ringSettled) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hasMoved = true;
      const vx = lastMx === -100 ? 0 : e.clientX - lastMx;
      const vy = lastMy === -100 ? 0 : e.clientY - lastMy;
      lastMx = e.clientX;
      lastMy = e.clientY;
      mx = e.clientX;
      my = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";

      if (Math.hypot(vx, vy) > 2.5) {
        spawn(mx, my, vx, vy);
      }
      ensureRunning();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest("[data-cursor], a, button") as HTMLElement | null;
      if (!el) return;
      const label = el.dataset.cursor || "";
      if (label) {
        activeLabel = label;
        labelEl.textContent = label;
        ring.style.width = "64px";
        ring.style.height = "64px";
        ring.style.backgroundColor = "var(--accent-soft)";
        ring.style.borderColor = "var(--accent)";
        labelEl.style.opacity = "1";
      } else {
        ring.style.width = "38px";
        ring.style.height = "38px";
        ring.style.borderColor = "var(--accent)";
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-cursor], a, button")) {
        activeLabel = "";
        ring.style.width = "28px";
        ring.style.height = "28px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "var(--line-strong)";
        labelEl.style.opacity = "0";
      }
    };

    const onLeave = () => {
      if (!activeLabel) {
        dot.style.opacity = "0";
        ring.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [enabled, effectiveTier]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[130] pointer-events-none"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)] pointer-events-none z-[132] opacity-0 transition-opacity duration-200"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-[var(--line-strong)] pointer-events-none z-[131] opacity-0 flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-200"
        style={{ willChange: "transform" }}
      >
        <span
          ref={labelRef}
          className="text-[0.55rem] font-mono-tech uppercase tracking-[0.14em] font-medium text-[var(--ink)] opacity-0 transition-opacity duration-150"
        />
      </div>
    </>
  );
}
