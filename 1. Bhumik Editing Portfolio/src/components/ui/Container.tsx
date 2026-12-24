import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Global content container establishing the consistent layout grid across all sections.
 * Occupies ~70-80% of horizontal space on desktop (1920x1080) with intentional side margins.
 */
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
