import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-[0.72rem] font-mono tracking-[0.14em] text-[#0F5C4D] font-medium uppercase">
          {eyebrow}
        </span>
        <span className="h-[1px] w-8 bg-[#0F5C4D]/30" />
      </div>

      <h2 className="font-serif-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.02] tracking-[-0.02em] text-[#111318] max-w-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base md:text-[1.05rem] text-[#4B5262] max-w-[620px] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
