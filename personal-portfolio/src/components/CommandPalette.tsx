"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { personalInfo } from "@/data/personal";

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
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "work",
        label: "View Selected Projects",
        group: "Navigation",
        hint: "#work",
        perform: () => {
          const el = document.getElementById("work");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else router.push("/#work");
        },
      },
      {
        id: "nomi",
        label: "Open Nomi Case Study",
        group: "Projects",
        hint: "/projects/nomi",
        perform: () => router.push("/projects/nomi"),
      },
      {
        id: "trashdash",
        label: "Open TrashDash Case Study",
        group: "Projects",
        hint: "/projects/trashdash",
        perform: () => router.push("/projects/trashdash"),
      },
      {
        id: "experience",
        label: "View Experience",
        group: "Navigation",
        hint: "#experience",
        perform: () => {
          const el = document.getElementById("experience");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else router.push("/#experience");
        },
      },
      {
        id: "skills",
        label: "Explore Skills",
        group: "Navigation",
        hint: "#skills",
        perform: () => {
          const el = document.getElementById("skills");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else router.push("/#skills");
        },
      },
      {
        id: "home",
        label: "Return to Home",
        group: "Navigation",
        hint: "/",
        perform: () => {
          const el = document.getElementById("hero");
          if (el) window.scrollTo({ top: 0, behavior: "smooth" });
          else router.push("/");
        },
      },
      {
        id: "resume",
        label: "Download Resume (PDF)",
        group: "Actions",
        hint: "PDF",
        perform: () => {
          window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "email",
        label: "Copy Email Address",
        group: "Actions",
        hint: personalInfo.email,
        perform: () => {
          navigator.clipboard?.writeText(personalInfo.email);
          setCopiedNotice(true);
          setTimeout(() => setCopiedNotice(false), 1800);
        },
      },
      {
        id: "github",
        label: "Visit GitHub",
        group: "External",
        hint: "@Bhumik1906",
        perform: () =>
          window.open(personalInfo.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "External",
        hint: "bhumik1906",
        perform: () =>
          window.open(personalInfo.linkedinUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "creative",
        label: "Visit Creative Portfolio",
        group: "External",
        hint: "bhumik1906.vercel.app",
        perform: () =>
          window.open(
            personalInfo.videoPortfolioUrl,
            "_blank",
            "noopener,noreferrer"
          ),
      },
    ],
    [router]
  );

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

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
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
        if (filtered[activeIndex].id !== "email") onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[250] bg-[#111318]/50 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl bg-[#F7F5F0] border border-[#111318]/15 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[#111318]/12 flex items-center gap-3 bg-white">
              <span className="text-xs font-mono text-[#6B7280]">⌘</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a project, section, or action..."
                className="flex-1 bg-transparent text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-[0.65rem] font-mono px-1.5 py-0.5 rounded border border-[#111318]/15 text-[#6B7280]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-xs font-mono text-[#6B7280] text-center py-8">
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
                        if (item.id !== "email") onClose();
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-sm transition-colors ${
                        active
                          ? "bg-[#111318] text-white"
                          : "text-[#111318] hover:bg-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-[0.65rem] font-mono shrink-0 ${
                          active ? "text-[#8AD1C1]" : "text-[#6B7280]"
                        }`}
                      >
                        {item.id === "email" && copiedNotice
                          ? "Copied ✓"
                          : item.hint || item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
