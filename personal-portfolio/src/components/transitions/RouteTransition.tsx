"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

interface RouteTransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

/**
 * Perforated violet vertical sheet wipe for genuine internal route changes.
 * - Starts navigation immediately (never blocks on animation).
 * - Hard timeout failsafe ensures the overlay can never strand.
 * - Bypassed for hash links, downloads, external links, mailto, reduced motion, and /recruiter.
 */
export function RouteTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [wipeKey, setWipeKey] = useState(0);
  const [active, setActive] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (!href || href.startsWith("#")) return;

      const isExternal =
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:");
      const isDownload = href.toLowerCase().endsWith(".pdf");
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const inRecruiter =
        pathname.startsWith("/recruiter") || href.startsWith("/recruiter");

      // Start route change immediately so navigation never waits on motion
      router.push(href);

      if (isExternal || isDownload || reduced || inRecruiter || href === pathname) {
        return;
      }

      clearTimer();
      setWipeKey((k) => k + 1);
      setActive(true);

      // Hard failsafe clears overlay after animation duration regardless of network speed
      timeoutRef.current = window.setTimeout(() => {
        setActive(false);
        timeoutRef.current = null;
      }, 620);
    },
    [pathname, router]
  );

  return (
    <RouteTransitionContext.Provider value={{ navigate, isTransitioning: active }}>
      {children}

      {active && (
        <div
          key={wipeKey}
          aria-hidden="true"
          className="fixed inset-0 z-[300] pointer-events-none overflow-hidden"
        >
          <div className="route-wipe-active absolute inset-x-0 -top-6 -bottom-6 flex flex-col">
            {/* Perforated top leading edge */}
            <svg
              viewBox="0 0 1440 28"
              preserveAspectRatio="none"
              className="w-full h-7 shrink-0 block"
            >
              <defs>
                <pattern
                  id="perfTop"
                  width="36"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 28 L0 12 A10 10 0 0 1 20 12 A8 8 0 0 1 36 12 L36 28 Z"
                    fill="#6F63E9"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="28" fill="url(#perfTop)" />
            </svg>

            {/* Solid violet sheet */}
            <div className="flex-1 bg-[#6F63E9] flex items-center justify-center">
              <svg width="42" height="42" viewBox="0 0 64 64" fill="none" opacity="0.35">
                <g transform="translate(32 32)">
                  <path d="M0 -5 C-7 -11 -9 -21 0 -24 C9 -21 7 -11 0 -5 Z" fill="#F6F5F0" />
                  <path d="M0 5 C7 11 9 21 0 24 C-9 21 -7 11 0 5 Z" fill="#F6F5F0" />
                  <path d="M5 0 C11 -7 21 -9 24 0 C21 9 11 7 5 0 Z" fill="#F6F5F0" />
                  <path d="M-5 0 C-11 7 -21 9 -24 0 C-21 -9 -11 -7 -5 0 Z" fill="#F6F5F0" />
                  <rect x="-4" y="-4" width="8" height="8" transform="rotate(45)" fill="#080808" />
                </g>
              </svg>
            </div>

            {/* Perforated bottom trailing edge */}
            <svg
              viewBox="0 0 1440 28"
              preserveAspectRatio="none"
              className="w-full h-7 shrink-0 block rotate-180"
            >
              <defs>
                <pattern
                  id="perfBot"
                  width="36"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 28 L0 12 A10 10 0 0 1 20 12 A8 8 0 0 1 36 12 L36 28 Z"
                    fill="#6F63E9"
                  />
                </pattern>
              </defs>
              <rect width="1440" height="28" fill="url(#perfBot)" />
            </svg>
          </div>
        </div>
      )}
    </RouteTransitionContext.Provider>
  );
}
