"use client";

import { useRef } from "react";

interface BSLogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom geometric interlocking BS monogram.
 * Clicking 5 times toggles a subtle discoverable blueprint grid overlay.
 */
export default function BSLogo({ size = 32, className = "" }: BSLogoProps) {
  const clicksRef = useRef<number[]>([]);

  const handleSecretClick = () => {
    const now = Date.now();
    clicksRef.current = [...clicksRef.current.filter((t) => now - t < 1800), now];
    if (clicksRef.current.length >= 5) {
      clicksRef.current = [];
      const current = document.documentElement.getAttribute("data-blueprint");
      if (current === "on") {
        document.documentElement.removeAttribute("data-blueprint");
      } else {
        document.documentElement.setAttribute("data-blueprint", "on");
      }
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={handleSecretClick}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Crisp architectural frame */}
      <path
        d="M5 11V5H11M29 5H35V11M35 29V35H29M11 35H5V29"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      {/* Interlocking B spine & counters */}
      <path
        d="M11 10H18.5C21 10 22.8 11.4 22.8 13.7C22.8 15.6 21.5 16.9 19.6 17.3C21.9 17.7 23.4 19.2 23.4 21.6C23.4 24.3 21.2 26 18.2 26H11V10Z"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* Interlocking S ribbon */}
      <path
        d="M30 14C29.4 11.7 27.6 10.6 25.2 10.6C22.9 10.6 21.4 11.9 21.4 13.7C21.4 15.7 23.2 16.5 25.6 17.2C28.1 17.9 30.2 19 30.2 21.7C30.2 24.4 28.1 26.2 25.1 26.2C22.6 26.2 20.8 25 20.1 22.8"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Subtle precision dot */}
      <circle cx="11" cy="30.5" r="1.4" fill="var(--accent)" />
    </svg>
  );
}
