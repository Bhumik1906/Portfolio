"use client";

import Link, { LinkProps } from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import { useRouteTransition } from "@/components/transitions/RouteTransition";

type TransitionLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

/**
 * Drop-in Link that triggers the perforated violet sheet wipe for genuine
 * internal route changes while preserving native behaviour for modified clicks,
 * hash links, downloads, external URLs, and reduced motion.
 */
export default function TransitionLink({
  href,
  onClick,
  target,
  download,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = useRouteTransition();
  const pathname = usePathname();
  const hrefStr = typeof href === "string" ? href : href.pathname || "";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      target === "_blank" ||
      Boolean(download)
    ) {
      return;
    }

    const isInternalRoute =
      hrefStr.startsWith("/") &&
      !hrefStr.startsWith("//") &&
      !hrefStr.includes("#") &&
      !hrefStr.toLowerCase().endsWith(".pdf");

    if (isInternalRoute && hrefStr !== pathname) {
      e.preventDefault();
      navigate(hrefStr);
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      target={target}
      download={download}
      {...rest}
    >
      {children}
    </Link>
  );
}
