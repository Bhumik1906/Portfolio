"use client";

import { useRef } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

/**
 * Direct-DOM 3D tilt + dynamic spotlight border (zero React re-renders on move).
 */
export default function TiltSurface({
  children,
  className = "",
  intensity = 4,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { effectiveTier, isTouchDevice } = usePerformance();

  const active =
    !isTouchDevice && (effectiveTier === "ultra" || effectiveTier === "balanced");

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity * 2;
    const ry = (px - 0.5) * intensity * 2;
    ref.current.style.transition = "transform 0.08s ease-out";
    ref.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(320px circle at ${px * 100}% ${py * 100}%, var(--accent-soft), transparent 70%)`;
    }
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
    ref.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ willChange: active ? "transform" : undefined }}
      className={`relative ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-10"
      />
      {children}
    </div>
  );
}
