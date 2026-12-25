import React from "react";

/**
 * Original lightweight hand-drawn SVG illustrations for Bhumik's Digital Sketchbook.
 * Every mark is custom vector linework — zero stock graphics or borrowed assets.
 */

export function PaperPlaneSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="44"
      viewBox="0 0 64 48"
      fill="none"
      className={className}
    >
      <path
        className="hero-draw-path"
        pathLength={100}
        d="M5 19 L58 6 L28 42 L23 25 L5 19 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        className="hero-draw-path"
        pathLength={100}
        d="M58 6 L23 25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M23 25 L29 31 L28 42"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M3 34 C9 30 13 36 18 30"
        stroke="#6F63E9"
        strokeWidth="1.4"
        strokeDasharray="2.5 3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SmileySticker({
  className = "",
  label = "HI!",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      {/* Die-cut soft white outline */}
      <circle cx="24" cy="24" r="21" fill="#F6F5F0" />
      <circle cx="24" cy="24" r="18.2" fill="#6F63E9" />
      {/* Slight hand-drawn inner ring */}
      <path
        d="M11 19 C13 10, 29 7, 36 15"
        stroke="#A49AFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Friendly minimalist eyes & smile */}
      <circle cx="17.5" cy="21" r="2.1" fill="#F6F5F0" />
      <circle cx="30.5" cy="21" r="2.1" fill="#F6F5F0" />
      <path
        d="M15.5 27.5 C19 33.5, 29 33.5, 32.5 27.5"
        stroke="#F6F5F0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <title>{label}</title>
    </svg>
  );
}

export function BarcodeStamp({ className = "" }: { className?: string }) {
  const bars = [
    [2, 2], [6, 1], [9, 3], [14, 1], [17, 2], [22, 1], [25, 3],
    [30, 1], [33, 1.5], [37, 2.5], [42, 1], [45, 2], [50, 1.5],
    [54, 1], [57, 3], [62, 1], [65, 2], [70, 1.5], [74, 2.5],
  ];
  return (
    <svg
      aria-hidden="true"
      width="78"
      height="24"
      viewBox="0 0 78 24"
      fill="none"
      className={className}
    >
      {bars.map(([x, w], i) => (
        <rect
          key={i}
          x={x}
          y="2"
          width={w}
          height={i % 5 === 0 ? 18 : 15}
          fill="currentColor"
          opacity={i % 3 === 0 ? 0.92 : 0.72}
        />
      ))}
    </svg>
  );
}

export function HandArrow({
  className = "",
  direction = "down-right",
}: {
  className?: string;
  direction?: "down-right" | "left" | "up-right";
}) {
  const d =
    direction === "left"
      ? "M46 14 C34 8, 22 10, 6 16 M13 9 L5 16 L15 20"
      : direction === "up-right"
      ? "M6 26 C18 24, 30 16, 40 7 M30 7 L41 6 L39 17"
      : "M6 6 C18 8, 30 14, 40 26 M32 25 L41 27 L41 17";
  return (
    <svg
      aria-hidden="true"
      width="48"
      height="32"
      viewBox="0 0 48 32"
      fill="none"
      className={className}
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TornEdgeDivider({
  fill = "#DCDDE5",
  bg = "#080808",
  flip = false,
  id = "torn-edge",
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
  id?: string;
}) {
  // Irregular organic hand-torn SVG path across 1440px (not a uniform scallop)
  const tornPath =
    "M0 24 L0 12 L24 9 L46 14 L74 7 L102 12 L128 6 L158 13 L188 8 L220 14 L248 7 L282 12 L310 5 L344 13 L376 9 L408 15 L442 6 L474 12 L506 8 L538 14 L572 7 L606 11 L638 6 L672 13 L704 8 L738 15 L768 7 L802 12 L836 6 L870 13 L902 8 L936 14 L968 6 L1002 12 L1034 7 L1068 14 L1100 8 L1132 13 L1166 6 L1200 12 L1234 7 L1266 14 L1298 9 L1330 13 L1362 7 L1394 12 L1420 8 L1440 12 L1440 24 Z";
  return (
    <svg
      id={id}
      aria-hidden="true"
      viewBox="0 0 1440 24"
      preserveAspectRatio="none"
      style={{ backgroundColor: bg }}
      className={`w-full h-5 sm:h-6 block ${flip ? "rotate-180" : ""}`}
    >
      <path d={tornPath} fill={fill} />
      <path
        d={tornPath.replace(" L1440 24 Z", "")}
        fill="none"
        stroke="rgba(20,20,23,0.08)"
        strokeWidth="1"
      />
    </svg>
  );
}

export function SignatureFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="112"
      height="20"
      viewBox="0 0 112 20"
      fill="none"
      className={className}
    >
      <path
        d="M3 13 C22 5, 42 17, 64 9 C82 3, 95 14, 109 8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
