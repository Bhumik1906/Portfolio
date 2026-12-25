"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type QualityPreference = "auto" | "full" | "static";

interface PerformanceContextValue {
  preference: QualityPreference;
  effectiveMode: "full" | "static";
  setPreference: (pref: QualityPreference) => void;
  reducedMotion: boolean;
  isTouchDevice: boolean;
}

const PerformanceContext = createContext<PerformanceContextValue>({
  preference: "auto",
  effectiveMode: "full",
  setPreference: () => {},
  reducedMotion: false,
  isTouchDevice: false,
});

const STORAGE_KEY = "bhumik_quality_v4";

function isLowPowerOrSmall(): boolean {
  if (typeof window === "undefined") return false;
  if (window.innerWidth < 640) return true;
  const cores = navigator.hardwareConcurrency || 4;
  const mem =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
  return cores <= 2 || mem <= 2;
}

export function PerformanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preference, setPreferenceState] = useState<QualityPreference>(() => {
    if (typeof window === "undefined") return "auto";
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as QualityPreference | null;
      if (saved === "auto" || saved === "full" || saved === "static") {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return "auto";
  });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const sync = (reduced: boolean) => {
      setReducedMotion(reduced);
      setIsTouchDevice(touch);
      setLowPower(isLowPowerOrSmall());
    };
    const id = requestAnimationFrame(() => sync(mq.matches));
    const onChange = (e: MediaQueryListEvent) => sync(e.matches);
    const onResize = () => setLowPower(isLowPowerOrSmall());
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const setPreference = useCallback((pref: QualityPreference) => {
    setPreferenceState(pref);
    try {
      localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // ignore
    }
  }, []);

  const effectiveMode: "full" | "static" = useMemo(() => {
    if (reducedMotion || preference === "static") return "static";
    if (preference === "full") return "full";
    return lowPower ? "static" : "full";
  }, [preference, reducedMotion, lowPower]);

  const value = useMemo(
    () => ({
      preference,
      effectiveMode,
      setPreference,
      reducedMotion,
      isTouchDevice,
    }),
    [preference, effectiveMode, setPreference, reducedMotion, isTouchDevice]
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
