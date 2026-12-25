"use client";

import { useEffect, useRef, useState } from "react";

type AlgoId = "bubble" | "insertion" | "selection";

function makeRandomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 88) + 12);
}

export default function SortingVisualizer() {
  const [algo, setAlgo] = useState<AlgoId>("bubble");
  const [size, setSize] = useState(18);
  const [speed, setSpeed] = useState(65);
  const [bars, setBars] = useState<number[]>(() => makeRandomArray(18));
  const [active, setActive] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState(0);
  const cancelRef = useRef(false);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const reset = (nextSize = size) => {
    cancelRef.current = true;
    setRunning(false);
    setBars(makeRandomArray(nextSize));
    setActive([]);
    setSorted([]);
    setSteps(0);
  };

  const runSort = async () => {
    if (running) {
      cancelRef.current = true;
      setRunning(false);
      return;
    }
    cancelRef.current = false;
    setRunning(true);
    setSorted([]);
    setSteps(0);

    const arr = [...bars];
    const delay = () =>
      new Promise<void>((res) => setTimeout(res, Math.max(12, 220 - speed * 2)));

    let count = 0;

    if (algo === "bubble") {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          if (cancelRef.current) return;
          setActive([j, j + 1]);
          count++;
          setSteps(count);
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            setBars([...arr]);
          }
          await delay();
        }
        setSorted((prev) => [...prev, arr.length - i - 1]);
      }
    } else if (algo === "insertion") {
      setSorted([0]);
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          if (cancelRef.current) return;
          setActive([j, j + 1]);
          arr[j + 1] = arr[j];
          count++;
          setSteps(count);
          setBars([...arr]);
          await delay();
          j--;
        }
        arr[j + 1] = key;
        setBars([...arr]);
        setSorted(Array.from({ length: i + 1 }, (_, k) => k));
      }
    } else {
      for (let i = 0; i < arr.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
          if (cancelRef.current) return;
          setActive([minIdx, j]);
          count++;
          setSteps(count);
          if (arr[j] < arr[minIdx]) minIdx = j;
          await delay();
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          setBars([...arr]);
        }
        setSorted((prev) => [...prev, i]);
      }
    }

    setActive([]);
    setSorted(arr.map((_, i) => i));
    setRunning(false);
  };

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.14em] text-[var(--accent)]">
            Experiment 01 · Educational Simulation
          </span>
          <h3 className="font-display text-2xl font-bold text-[var(--ink)] mt-1">
            Sorting Algorithm Visualizer
          </h3>
        </div>
        <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
          Comparisons: <strong className="text-[var(--ink)] tabular-nums">{steps}</strong>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="inline-flex p-1 rounded-full bg-[var(--bg)] border border-[var(--line)]">
          {(["bubble", "insertion", "selection"] as AlgoId[]).map((id) => (
            <button
              key={id}
              type="button"
              disabled={running}
              onClick={() => setAlgo(id)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono-tech capitalize transition-colors disabled:opacity-50 ${
                algo === id
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              {id}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={runSort}
          className="h-9 px-4 rounded-full bg-[var(--ink)] hover:bg-[var(--accent)] text-[var(--bg)] hover:text-[var(--accent-ink)] text-xs font-semibold transition-colors"
        >
          {running ? "Stop" : "Run Sort"}
        </button>

        <button
          type="button"
          onClick={() => reset()}
          className="h-9 px-3.5 rounded-full border border-[var(--line-strong)] text-xs font-mono-tech text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
        >
          Shuffle
        </button>

        <label className="flex items-center gap-2 text-xs font-mono-tech text-[var(--ink-secondary)] ml-auto">
          <span>Size</span>
          <input
            type="range"
            min={8}
            max={30}
            value={size}
            disabled={running}
            onChange={(e) => {
              const next = Number(e.target.value);
              setSize(next);
              reset(next);
            }}
            className="accent-[var(--accent)] w-20"
          />
        </label>

        <label className="flex items-center gap-2 text-xs font-mono-tech text-[var(--ink-secondary)]">
          <span>Speed</span>
          <input
            type="range"
            min={20}
            max={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-[var(--accent)] w-20"
          />
        </label>
      </div>

      {/* Bar Stage */}
      <div className="h-[220px] flex items-end gap-1.5 pt-4 px-3 pb-3 rounded-xl bg-[var(--bg)] border border-[var(--line)]">
        {bars.map((val, i) => {
          const isAct = active.includes(i);
          const isDone = sorted.includes(i);
          return (
            <div
              key={i}
              title={String(val)}
              className="flex-1 rounded-t-sm transition-[height,background-color] duration-75"
              style={{
                height: `${val}%`,
                backgroundColor: isAct
                  ? "var(--warning)"
                  : isDone
                  ? "var(--success)"
                  : "var(--accent)",
                opacity: isAct || isDone ? 1 : 0.65,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
