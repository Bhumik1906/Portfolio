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

const TORN_TOP_PATH =
  "M0 32 L0 14 L32 10 L62 18 L94 8 L130 16 L168 7 L206 17 L242 9 L280 19 L318 8 L358 15 L396 6 L434 18 L474 10 L512 17 L552 7 L592 15 L630 8 L668 18 L708 9 L748 16 L788 7 L828 17 L866 9 L906 18 L944 8 L984 16 L1022 7 L1062 17 L1102 9 L1140 16 L1178 8 L1218 18 L1258 9 L1296 17 L1336 8 L1376 15 L1412 10 L1440 14 L1440 32 Z";

/**
 * Directional torn-paper violet sheet wipe for genuine internal route changes.
 * - Forward navigation sweeps UP (opening a page); returning to / sweeps DOWN (closing back to index).
 * - Starts navigation immediately so routing never waits on motion.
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
  const [direction, setDirection] = useState<"forward" | "back">("forward");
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

      // Start route change immediately
      router.push(href);

      if (
        isExternal ||
        isDownload ||
        reduced ||
        inRecruiter ||
        href === pathname
      ) {
        return;
      }

      const goingBack = href === "/" && pathname !== "/";
      setDirection(goingBack ? "back" : "forward");

      clearTimer();
      setWipeKey((k) => k + 1);
      setActive(true);

      // Hard failsafe ensures overlay can never get stuck
      timeoutRef.current = window.setTimeout(() => {
        setActive(false);
        timeoutRef.current = null;
      }, 640);
    },
    [pathname, router]
  );

  return (
    <RouteTransitionContext.Provider
      value={{ navigate, isTransitioning: active }}
    >
      {children}

      {active && (
        <div
          key={wipeKey}
          aria-hidden="true"
          className="fixed inset-0 z-[300] pointer-events-none overflow-hidden"
        >
          <div
            className={`${
              direction === "back" ? "route-wipe-back" : "route-wipe-forward"
            } absolute inset-x-0 -top-8 -bottom-8 flex flex-col`}
          >
            {/* Irregular hand-torn top leading edge */}
            <svg
              viewBox="0 0 1440 32"
              preserveAspectRatio="none"
              className="w-full h-8 shrink-0 block"
            >
              <path d={TORN_TOP_PATH} fill="#6F63E9" />
            </svg>

            {/* Solid signature violet sheet with faint fleuron watermark */}
            <div className="flex-1 bg-[#6F63E9] flex flex-col items-center justify-center gap-3">
              <svg
                width="52"
                height="52"
                viewBox="0 0 64 64"
                fill="none"
                opacity="0.42"
              >
                <g transform="translate(32 32)">
                  <path
                    d="M0 -5 C-7 -11 -9 -21 0 -24 C9 -21 7 -11 0 -5 Z"
                    fill="#F6F5F0"
                  />
                  <path
                    d="M0 5 C7 11 9 21 0 24 C-9 21 -7 11 0 5 Z"
                    fill="#F6F5F0"
                  />
                  <path
                    d="M5 0 C11 -7 21 -9 24 0 C21 9 11 7 5 0 Z"
                    fill="#F6F5F0"
                  />
                  <path
                    d="M-5 0 C-11 7 -21 9 -24 0 C-21 -9 -11 -7 -5 0 Z"
                    fill="#F6F5F0"
                  />
                  <rect
                    x="-4"
                    y="-4"
                    width="8"
                    height="8"
                    transform="rotate(45)"
                    fill="#080808"
                  />
                </g>
              </svg>
              <span className="font-hand text-xl text-[#F6F5F0]/80 -rotate-2">
                {direction === "back" ? "back to index" : "turning the page"}
              </span>
            </div>

            {/* Irregular hand-torn bottom trailing edge */}
            <svg
              viewBox="0 0 1440 32"
              preserveAspectRatio="none"
              className="w-full h-8 shrink-0 block rotate-180"
            >
              <path d={TORN_TOP_PATH} fill="#6F63E9" />
            </svg>
          </div>
        </div>
      )}
    </RouteTransitionContext.Provider>
  );
}
