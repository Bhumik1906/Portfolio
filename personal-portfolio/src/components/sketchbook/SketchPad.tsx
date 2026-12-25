"use client";

import { useEffect, useRef, useState } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

const INK_COLORS = [
  { name: "Violet", hex: "#6F63E9" },
  { name: "Chalk", hex: "#F6F5F0" },
  { name: "Ink", hex: "#141417" },
];

/**
 * Optional isolated drawing mode.
 * Supports Undo, Clear, color swatches, Escape exit, and zero persistence/transmission.
 */
export default function SketchPad() {
  const { sketchMode, setSketchMode } = usePerformance();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<ImageData[]>([]);
  const colorRef = useRef(INK_COLORS[0].hex);

  const [color, setColor] = useState(INK_COLORS[0].hex);
  const [strokeCount, setStrokeCount] = useState(0);

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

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
      ctx.lineWidth = 3.2;
      historyRef.current = [];
      setStrokeCount(0);
    };
    resize();

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest("[data-sketch-ui]")) return;
      // Save snapshot for Undo (limit stack to 12 frames)
      try {
        const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
        historyRef.current.push(snap);
        if (historyRef.current.length > 12) historyRef.current.shift();
      } catch {
        // ignore readback errors
      }
      drawing = true;
      lastX = e.clientX;
      lastY = e.clientY;
      ctx.strokeStyle = colorRef.current;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      setStrokeCount((n) => n + 1);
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

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const snap = historyRef.current.pop();
    if (!canvas || !ctx || !snap) return;
    ctx.putImageData(snap, 0, 0);
    setStrokeCount((n) => Math.max(0, n - 1));
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    historyRef.current = [];
    setStrokeCount(0);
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
        className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 bg-[#111114]/95 border border-[#6F63E9]/60 shadow-2xl text-xs font-mono-tech text-[#F6F5F0]"
      >
        <div className="flex items-center gap-1.5 mr-1">
          {INK_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setColor(c.hex)}
              aria-label={`Select ${c.name} ink`}
              style={{ backgroundColor: c.hex }}
              className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                color === c.hex ? "border-[#A49AFF] scale-110" : "border-white/30"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleUndo}
          disabled={strokeCount === 0}
          className="min-h-[34px] px-2.5 border border-white/20 hover:border-[#A49AFF] disabled:opacity-40 transition-colors cursor-pointer"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={strokeCount === 0}
          className="min-h-[34px] px-2.5 border border-white/20 hover:border-[#A49AFF] disabled:opacity-40 transition-colors cursor-pointer"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => setSketchMode(false)}
          className="min-h-[34px] px-3 bg-[#6F63E9] hover:bg-[#5E52D8] text-[#F6F5F0] transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
