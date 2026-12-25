"use client";

import { useRef } from "react";
import { usePerformance } from "@/components/performance/PerformanceContext";

/**
 * Direct-DOM magnetic displacement button wrapper (zero React state churn).
 */
export default function MagneticButton({
  children,
  strength = 0.2,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { effectiveTier, isTouchDevice } = usePerformance();
  const active =
    !isTouchDevice && (effectiveTier === "ultra" || effectiveTier === "balanced");

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transition = "transform 0.1s ease-out";
    ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
    ref.current.style.transform = "translate3d(0px, 0px, 0px)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </div>
  );
}
