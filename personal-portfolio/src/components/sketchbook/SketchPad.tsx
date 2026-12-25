"use client";

import { useEffect, useRef, useState } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

/**
 * Optional isolated violet-ink drawing mode.
 * Allows visitors to doodle freely over the viewport without persisting or sending data.
 */
export default function SketchPad() {
  const { sketchMode, setSketchMode } = usePerformance();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasStrokes, setHasStrokes] = useState(false);

  useEffect(() => {
    if (!sketchMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#6F63E9";
      ctx.lineWidth = 3.2;
    };
    resize();

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest("[data-sketch-ui]")) return;
      drawing = true;
      lastX = e.clientX;
      lastY = e.clientY;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      setHasStrokes(true);
    };

    const onMove = (e: PointerEvent) => {
      if (!drawing) return;
      const mx = (lastX + e.clientX) * 0.5;
      const my = (lastY + e.clientY) * 0.5;
      ctx.quadraticCurveTo(lastX, lastY, mx, my);
      ctx.stroke();
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onUp = () => {
      drawing = false;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSketchMode(false);
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", resize);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", resize);
    };
  }, [sketchMode, setSketchMode]);

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    setHasStrokes(false);
  };

  if (!sketchMode) return null;

  return (
    <div
      className="fixed inset-0 z-[280] no-print"
      role="region"
      aria-label="Sketch mode canvas"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair touch-none"
      />
      <div
        data-sketch-ui
        className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-[#111114]/95 border border-[#6F63E9]/60 shadow-2xl text-xs font-mono-tech text-[#F6F5F0]"
      >
        <span className="font-hand text-base text-[#A49AFF] mr-1">
          violet ink
        </span>
        <button
          type="button"
          onClick={handleClear}
          disabled={!hasStrokes}
          className="min-h-[34px] px-3 border border-white/20 hover:border-[#A49AFF] disabled:opacity-40 transition-colors"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => setSketchMode(false)}
          className="min-h-[34px] px-3 bg-[#6F63E9] hover:bg-[#5E52D8] text-[#F6F5F0] transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}
