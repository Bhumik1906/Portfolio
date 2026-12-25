"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type QualityPreference = "auto" | "high" | "balanced" | "lite";
export type EffectiveQuality = "high" | "balanced" | "lite";

interface PerformanceContextValue {
  preference: QualityPreference;
  effectiveQuality: EffectiveQuality;
  effectiveMode: "full" | "static";
  setPreference: (pref: QualityPreference) => void;
  reducedMotion: boolean;
  isTouchDevice: boolean;
  cursorEnabled: boolean;
  setCursorEnabled: (enabled: boolean) => void;
  sketchMode: boolean;
  setSketchMode: (enabled: boolean) => void;
}

const PerformanceContext = createContext<PerformanceContextValue>({
  preference: "auto",
  effectiveQuality: "high",
  effectiveMode: "full",
  setPreference: () => {},
  reducedMotion: false,
  isTouchDevice: false,
  cursorEnabled: true,
  setCursorEnabled: () => {},
  sketchMode: false,
  setSketchMode: () => {},
});

const QUALITY_KEY = "bhumik_quality_v5";
const CURSOR_KEY = "bhumik_cursor_v5";

function detectHardwareTier(): EffectiveQuality {
  if (typeof window === "undefined") return "high";
  if (window.innerWidth < 640) return "balanced";
  const cores = navigator.hardwareConcurrency || 4;
  const mem =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
  if (cores <= 2 || mem <= 2) return "lite";
  if (cores <= 4 || mem <= 4) return "balanced";
  return "high";
}

export function PerformanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preference, setPreferenceState] = useState<QualityPreference>(() => {
    if (typeof window === "undefined") return "auto";
    try {
      const saved = localStorage.getItem(QUALITY_KEY) as QualityPreference | null;
      if (
        saved === "auto" ||
        saved === "high" ||
        saved === "balanced" ||
        saved === "lite"
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return "auto";
  });

  const [cursorEnabled, setCursorEnabledState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = localStorage.getItem(CURSOR_KEY);
      if (saved === "0") return false;
    } catch {
      // ignore
    }
    return true;
  });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hardwareTier, setHardwareTier] = useState<EffectiveQuality>("high");
  const [degradedTier, setDegradedTier] = useState<EffectiveQuality | null>(null);
  const [sketchMode, setSketchMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const sync = (reduced: boolean) => {
      setReducedMotion(reduced);
      setIsTouchDevice(touch);
      setHardwareTier(detectHardwareTier());
    };
    const id = requestAnimationFrame(() => sync(mq.matches));
    const onChange = (e: MediaQueryListEvent) => sync(e.matches);
    const onResize = () => setHardwareTier(detectHardwareTier());
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Sustained low-FPS check during real scroll bursts only (never runs an idle loop)
  useEffect(() => {
    if (preference !== "auto" || reducedMotion || typeof window === "undefined") {
      return;
    }
    let samples: number[] = [];
    let lastTs = 0;
    let rafId = 0;
    let measuring = false;
    let idleTimer: number | null = null;
    let lastSwitchTs = 0;

    const tick = (ts: number) => {
      if (lastTs > 0) {
        const dt = ts - lastTs;
        if (dt > 0 && dt < 250) samples.push(dt);
      }
      lastTs = ts;
      if (samples.length >= 28) {
        const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
        // 3000ms hysteresis cooldown prevents rapid quality thrashing
        if (ts - lastSwitchTs > 3000) {
          if (avg > 38) {
            setDegradedTier("lite");
            lastSwitchTs = ts;
          } else if (avg > 26) {
            setDegradedTier((prev) => (prev === "lite" ? "lite" : "balanced"));
            lastSwitchTs = ts;
          }
        }
        measuring = false;
        samples = [];
        lastTs = 0;
        return;
      }
      if (measuring) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (document.hidden) return;
      if (!measuring) {
        measuring = true;
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        measuring = false;
        cancelAnimationFrame(rafId);
        samples = [];
        lastTs = 0;
      }, 280);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
    };
  }, [preference, reducedMotion]);

  const setPreference = useCallback((pref: QualityPreference) => {
    setPreferenceState(pref);
    setDegradedTier(null);
    try {
      localStorage.setItem(QUALITY_KEY, pref);
    } catch {
      // ignore
    }
  }, []);

  const setCursorEnabled = useCallback((enabled: boolean) => {
    setCursorEnabledState(enabled);
    try {
      localStorage.setItem(CURSOR_KEY, enabled ? "1" : "0");
    } catch {
      // ignore
    }
  }, []);

  const effectiveQuality: EffectiveQuality = useMemo(() => {
    if (reducedMotion) return "lite";
    if (preference !== "auto") return preference;
    if (degradedTier === "lite" || hardwareTier === "lite") return "lite";
    if (degradedTier === "balanced" || hardwareTier === "balanced") {
      return "balanced";
    }
    return "high";
  }, [preference, reducedMotion, degradedTier, hardwareTier]);

  const effectiveMode: "full" | "static" =
    effectiveQuality === "lite" ? "static" : "full";

  useEffect(() => {
    document.documentElement.setAttribute("data-quality", effectiveQuality);
  }, [effectiveQuality]);

  const value = useMemo(
    () => ({
      preference,
      effectiveQuality,
      effectiveMode,
      setPreference,
      reducedMotion,
      isTouchDevice,
      cursorEnabled,
      setCursorEnabled,
      sketchMode,
      setSketchMode,
    }),
    [
      preference,
      effectiveQuality,
      effectiveMode,
      setPreference,
      reducedMotion,
      isTouchDevice,
      cursorEnabled,
      setCursorEnabled,
      sketchMode,
    ]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  return useContext(PerformanceContext);
}
