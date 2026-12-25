"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { personalInfo } from "@/data/personal";
import { hasPublicLiveLink, softwareProjects } from "@/data/projects";
import { useTheme } from "@/components/effects/ThemeContext";

interface CommandAction {
  id: string;
  label: string;
  group: string;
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
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(() => {
    const trashdash = softwareProjects.find((p) => p.slug === "trashdash");
    const items: CommandAction[] = [
      { id: "work", label: "Explore selected projects", group: "Navigate", hint: "#work", perform: () => router.push("/#work") },
      { id: "playground", label: "Open Engineering Playground", group: "Navigate", hint: "/playground", perform: () => router.push("/playground") },
      { id: "recruiter", label: "Open Recruiter Mode", group: "Navigate", hint: "/recruiter", perform: () => router.push("/recruiter") },
      { id: "nomi-cs", label: "Read Nomi case study", group: "Projects", hint: "/projects/nomi", perform: () => router.push("/projects/nomi") },
      { id: "trashdash-cs", label: "Read TrashDash case study", group: "Projects", hint: "/projects/trashdash", perform: () => router.push("/projects/trashdash") },
    ];

    if (trashdash && hasPublicLiveLink(trashdash) && trashdash.liveUrl) {
      const url = trashdash.liveUrl;
      items.push({
        id: "trashdash-play",
        label: "Play TrashDash",
        group: "Projects",
        hint: "↗",
        perform: () => window.open(url, "_blank", "noopener,noreferrer"),
      });
    }

    items.push(
      { id: "experience", label: "View experience timeline", group: "Navigate", hint: "#experience", perform: () => router.push("/#experience") },
      { id: "skills", label: "View skills & knowledge graph", group: "Navigate", hint: "#skills", perform: () => router.push("/#skills") },
      { id: "about", label: "About Bhumik", group: "Navigate", hint: "#about", perform: () => router.push("/#about") },
      { id: "theme", label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`, group: "Preferences", hint: "Theme", perform: () => toggleTheme() },
      { id: "resume", label: "Download résumé (PDF)", group: "Actions", hint: "PDF", perform: () => window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer") },
      {
        id: "email",
        label: "Copy email address",
        group: "Actions",
        hint: personalInfo.email,
        perform: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopiedNotice(true);
          setTimeout(() => setCopiedNotice(false), 1800);
        },
      },
      { id: "github", label: "Open GitHub", group: "External", hint: "@Bhumik1906", perform: () => window.open(personalInfo.githubUrl, "_blank", "noopener,noreferrer") },
      { id: "linkedin", label: "Open LinkedIn", group: "External", hint: "bhumik1906", perform: () => window.open(personalInfo.linkedinUrl, "_blank", "noopener,noreferrer") },
      { id: "creative", label: "Visit separate creative portfolio", group: "External", hint: "bhumik1906.vercel.app", perform: () => window.open(personalInfo.videoPortfolioUrl, "_blank", "noopener,noreferrer") }
    );

    return items;
  }, [router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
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
        setActiveIndex((i) => (i - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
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
      className="fixed inset-0 z-[250] bg-black/65 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[var(--surface)] border border-[var(--line-strong)] shadow-[var(--shadow-lg)] overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-[var(--line)] flex items-center gap-3">
          <span className="text-xs font-mono-tech text-[var(--accent)]">⌘K</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a project, page, or command…"
            className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            className="text-[0.68rem] font-mono-tech px-2 py-0.5 rounded border border-[var(--line)] text-[var(--ink-secondary)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="text-xs font-mono-tech text-[var(--ink-muted)] text-center py-8">
              No matching commands.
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
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-sm transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] font-medium"
                      : "text-[var(--ink)] hover:bg-[var(--surface-elevated)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[0.68rem] font-mono-tech shrink-0 ${
                      active ? "opacity-80" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {item.id === "email" && copiedNotice ? "Copied ✓" : item.hint}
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
