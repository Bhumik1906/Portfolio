"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { personalInfo } from "@/data/personal";
import { getVisibleProjectList } from "@/data/projects";
import { useTheme } from "@/components/effects/ThemeContext";
import { usePerformance } from "@/components/performance/PerformanceContext";
import { useRouteTransition } from "@/components/transitions/RouteTransition";

interface CommandAction {
  id: string;
  label: string;
  hint?: string;
  perform: () => void;
}

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { navigate } = useRouteTransition();
  const { theme, toggleTheme } = useTheme();
  const {
    preference,
    setPreference,
    cursorEnabled,
    setCursorEnabled,
    sketchMode,
    setSketchMode,
  } = usePerformance();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(() => {
    const projectActions: CommandAction[] = getVisibleProjectList().map((p) => ({
      id: `project-${p.slug}`,
      label: `${p.title} — ${p.domain}`,
      hint: `/projects/${p.slug}`,
      perform: () => navigate(`/projects/${p.slug}`),
    }));

    return [
      { id: "home", label: "Home", hint: "/", perform: () => navigate("/") },
      {
        id: "work",
        label: "Selected work",
        hint: "#work",
        perform: () => {
          const el = document.getElementById("work");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else navigate("/#work");
        },
      },
      ...projectActions,
      {
        id: "playground",
        label: "Playground",
        hint: "/playground",
        perform: () => navigate("/playground"),
      },
      {
        id: "recruiter",
        label: "Recruiter view",
        hint: "/recruiter",
        perform: () => navigate("/recruiter"),
      },
      {
        id: "experience",
        label: "Experience",
        hint: "#experience",
        perform: () => {
          const el = document.getElementById("experience");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else navigate("/#experience");
        },
      },
      {
        id: "skills",
        label: "Skills notebook",
        hint: "#skills",
        perform: () => {
          const el = document.getElementById("skills");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else navigate("/#skills");
        },
      },
      {
        id: "about",
        label: "About & records",
        hint: "#about",
        perform: () => {
          const el = document.getElementById("about");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else navigate("/#about");
        },
      },
      {
        id: "sketch",
        label: sketchMode ? "Exit sketch mode" : "Sketch with violet ink",
        hint: "canvas",
        perform: () => setSketchMode(!sketchMode),
      },
      {
        id: "cursor",
        label: `Ink trail: turn ${cursorEnabled ? "off" : "on"}`,
        hint: cursorEnabled ? "on" : "off",
        perform: () => setCursorEnabled(!cursorEnabled),
      },
      {
        id: "quality",
        label: `Quality: cycle (current ${preference})`,
        hint: preference,
        perform: () => {
          const order = ["auto", "high", "balanced", "lite"] as const;
          const next = order[(order.indexOf(preference) + 1) % order.length];
          setPreference(next);
        },
      },
      {
        id: "resume",
        label: "Résumé (PDF)",
        hint: "↗",
        perform: () =>
          window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "theme",
        label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        hint: theme,
        perform: () => toggleTheme(),
      },
      {
        id: "email",
        label: "Copy email address",
        hint: personalInfo.email,
        perform: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopiedNotice(true);
          setTimeout(() => setCopiedNotice(false), 1800);
        },
      },
      {
        id: "github",
        label: "GitHub",
        hint: "↗",
        perform: () =>
          window.open(personalInfo.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        hint: "↗",
        perform: () =>
          window.open(personalInfo.linkedinUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "editing",
        label: "Editing desk (creative portfolio)",
        hint: "↗",
        perform: () =>
          window.open(
            personalInfo.editingDeskUrl,
            "_blank",
            "noopener,noreferrer"
          ),
      },
    ];
  }, [
    navigate,
    theme,
    toggleTheme,
    preference,
    setPreference,
    cursorEnabled,
    setCursorEnabled,
    sketchMode,
    setSketchMode,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % Math.max(1, filtered.length));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex(
          (i) => (i - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
        );
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
        if (filtered[activeIndex].id !== "email") handleClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, filtered, activeIndex]);

  if (!open) return null;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[260] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[13vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search and jump"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[var(--surface)] border border-[var(--line-strong)] shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-[var(--line)] flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, pages or sketchbook tools…"
            className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="text-[0.68rem] font-mono-tech text-[var(--ink-muted)] hover:text-[var(--ink)] px-1 cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <p className="text-xs font-mono-tech text-[var(--ink-muted)] text-center py-6">
              No matches.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.perform();
                    if (item.id !== "email") handleClose();
                  }}
                  className={`w-full text-left px-4 min-h-[42px] flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--violet)] text-[#F6F5F0]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[0.68rem] font-mono-tech shrink-0 ${
                      active ? "text-[#F6F5F0]/90" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {item.id === "email" && copiedNotice ? "Copied" : item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
