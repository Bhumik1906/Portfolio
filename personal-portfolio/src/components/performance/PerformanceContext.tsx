"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type RenderTier = "ultra" | "balanced" | "lite" | "minimal";
export type PerformancePreference = "auto" | RenderTier | "reduced";

interface PerformanceContextValue {
  preference: PerformancePreference;
  effectiveTier: RenderTier;
  setPreference: (pref: PerformancePreference) => void;
  reducedMotion: boolean;
  webglSupported: boolean;
  isTouchDevice: boolean;
  isTabVisible: boolean;
  measuredFps: number | null;
}

const PerformanceContext = createContext<PerformanceContextValue | null>(null);

const STORAGE_KEY = "bhumik_perf_pref_v1";
const TIER_ORDER: RenderTier[] = ["minimal", "lite", "balanced", "ultra"];

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function detectInitialTier(
  reduced: boolean,
  webgl: boolean,
  touch: boolean
): RenderTier {
  if (reduced || !webgl) return "minimal";
  if (typeof navigator === "undefined") return "balanced";

  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;

  if (touch && width < 768) {
    return cores >= 6 && mem >= 4 ? "balanced" : "lite";
  }
  if (cores <= 2 || mem <= 2) return "lite";
  if (cores >= 8 && mem >= 8 && dpr <= 2) return "ultra";
  return "balanced";
}

export function PerformanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preference, setPreferenceState] = useState<PerformancePreference>(() => {
    if (typeof window === "undefined") return "auto";
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as PerformancePreference | null;
      if (
        saved &&
        ["auto", "ultra", "balanced", "lite", "minimal", "reduced"].includes(saved)
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return "auto";
  });
  const [autoTier, setAutoTier] = useState<RenderTier>("balanced");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [measuredFps, setMeasuredFps] = useState<number | null>(null);
  const lastDowngradeRef = useRef<number>(0);

  // Hydrate browser capabilities and stored preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const webgl = detectWebGL();

    const applyEnv = (reduced: boolean) => {
      setReducedMotion(reduced);
      setIsTouchDevice(touch);
      setWebglSupported(webgl);
      setAutoTier(detectInitialTier(reduced, webgl, touch));
    };
    const initId = requestAnimationFrame(() => applyEnv(mq.matches));

    const onMotionChange = (e: MediaQueryListEvent) => applyEnv(e.matches);
    const onVisibility = () => setIsTabVisible(!document.hidden);

    mq.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);

    // Friendly developer console Easter egg
    if (typeof console !== "undefined") {
      console.log(
        "%cBS // Bhumik Shah Portfolio 3.0%c\nBuilt with Next.js, TypeScript, Three.js & an adaptive rendering engine.\nTip: press Ctrl+K / Cmd+K for the command palette, or click the BS logo 5× for blueprint mode.",
        "background:#5EA3FF;color:#06070A;font-weight:700;padding:4px 8px;border-radius:4px;",
        "color:#A0AAB8;padding-top:4px;"
      );
    }

    return () => {
      cancelAnimationFrame(initId);
      mq.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Lightweight FPS sampler for sustained degradation downgrade (with 12s cooldown)
  useEffect(() => {
    if (!isTabVisible || reducedMotion || preference !== "auto") return;
    if (autoTier === "minimal") return;

    let frames = 0;
    let start = performance.now();
    let lowStreak = 0;
    let rafId = 0;

    const sample = (now: number) => {
      frames += 1;
      const elapsed = now - start;
      if (elapsed >= 1500) {
        const fps = Math.round((frames * 1000) / elapsed);
        setMeasuredFps(fps);
        frames = 0;
        start = now;

        if (fps < 32) {
          lowStreak += 1;
        } else {
          lowStreak = 0;
        }

        if (lowStreak >= 2 && now - lastDowngradeRef.current > 12000) {
          lastDowngradeRef.current = now;
          lowStreak = 0;
          setAutoTier((prev) => {
            const idx = TIER_ORDER.indexOf(prev);
            return idx > 0 ? TIER_ORDER[idx - 1] : prev;
          });
        }
      }
      rafId = requestAnimationFrame(sample);
    };

    rafId = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(rafId);
  }, [isTabVisible, reducedMotion, preference, autoTier]);

  const setPreference = useCallback((pref: PerformancePreference) => {
    setPreferenceState(pref);
    try {
      localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // ignore
    }
  }, []);

  const effectiveTier: RenderTier = useMemo(() => {
    if (preference === "reduced" || reducedMotion) return "minimal";
    if (preference === "auto") return autoTier;
    if (!webglSupported && (preference === "ultra" || preference === "balanced")) {
      return "lite";
    }
    return preference;
  }, [preference, reducedMotion, autoTier, webglSupported]);

  const value = useMemo(
    () => ({
      preference,
      effectiveTier,
      setPreference,
      reducedMotion: reducedMotion || preference === "reduced",
      webglSupported,
      isTouchDevice,
      isTabVisible,
      measuredFps,
    }),
    [
      preference,
      effectiveTier,
      setPreference,
      reducedMotion,
      webglSupported,
      isTouchDevice,
      isTabVisible,
      measuredFps,
    ]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  const ctx = useContext(PerformanceContext);
  if (!ctx) {
    return {
      preference: "auto" as PerformancePreference,
      effectiveTier: "balanced" as RenderTier,
      setPreference: () => {},
      reducedMotion: false,
      webglSupported: false,
      isTouchDevice: false,
      isTabVisible: true,
      measuredFps: null,
    };
  }
  return ctx;
}
