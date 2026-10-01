import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Standardized SectionHeader component used across ALL sections.
 * Aligns strictly to the global grid's left edge with consistent typography, letter spacing, and margins.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 md:mb-20 ${className}`}>
      {/* Category Eyebrow */}
      <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block mb-3">
        {eyebrow}
      </span>

      {/* Primary Section Title */}
      <h2 className="text-[clamp(2.4rem,5vw,4.2rem)] font-bold tracking-[-0.03em] text-[#ffffff] leading-[1.05] max-w-3xl">
        {title}
      </h2>

      {/* Supporting Description */}
      {description && (
        <p className="mt-4 text-base md:text-lg text-[#94a3b8] max-w-[620px] font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
