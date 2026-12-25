import React from "react";

interface PrintersFlowerProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
  centerColor?: string;
  className?: string;
  title?: string;
}

/**
 * Original violet printer's flower (typographic fleuron) used as Bhumik Shah's
 * personal mark across the masthead, home link, favicon, guide, and footer.
 */
export default function PrintersFlower({
  size = 32,
  color = "var(--violet)",
  secondaryColor = "var(--violet-text)",
  centerColor = "var(--ink)",
  className = "",
  title,
}: PrintersFlowerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <g transform="translate(32 32)">
        {/* Four primary cardinal petals */}
        <path
          d="M0 -5 C-7.5 -12 -9.5 -22.5 0 -27 C9.5 -22.5 7.5 -12 0 -5 Z"
          fill={color}
        />
        <path
          d="M0 5 C7.5 12 9.5 22.5 0 27 C-9.5 22.5 -7.5 12 0 5 Z"
          fill={color}
        />
        <path
          d="M5 0 C12 -7.5 22.5 -9.5 27 0 C22.5 9.5 12 7.5 5 0 Z"
          fill={color}
        />
        <path
          d="M-5 0 C-12 7.5 -22.5 9.5 -27 0 C-22.5 -9.5 -12 -7.5 -5 0 Z"
          fill={color}
        />
        {/* Four fine diagonal tendrils */}
        <path
          d="M6.5 -6.5 C11 -13 16 -15 19 -19 C15 -16 13 -11 6.5 -6.5 Z"
          fill={secondaryColor}
        />
        <path
          d="M-6.5 -6.5 C-13 -11 -15 -16 -19 -19 C-16 -15 -11 -13 -6.5 -6.5 Z"
          fill={secondaryColor}
        />
        <path
          d="M6.5 6.5 C13 11 15 16 19 19 C16 15 11 13 6.5 6.5 Z"
          fill={secondaryColor}
        />
        <path
          d="M-6.5 6.5 C-11 13 -16 15 -19 19 C-15 16 -13 11 -6.5 6.5 Z"
          fill={secondaryColor}
        />
        {/* Diamond typographic core */}
        <rect
          x="-4.2"
          y="-4.2"
          width="8.4"
          height="8.4"
          transform="rotate(45)"
          fill={centerColor}
        />
      </g>
    </svg>
  );
}
