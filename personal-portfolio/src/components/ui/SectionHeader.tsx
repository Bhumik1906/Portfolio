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
        <span className="text-[0.72rem] font-mono tracking-[0.18em] text-[#E2B86B] font-medium uppercase">
          {eyebrow}
        </span>
        <span className="h-[1px] w-10 bg-[#E2B86B]/40" />
      </div>

      <h2 className="font-serif-display text-[clamp(2.6rem,5.4vw,4.3rem)] leading-[1.0] tracking-[-0.02em] text-[#F4F1EA] max-w-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base md:text-[1.05rem] text-[#9BA3AF] max-w-[620px] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
