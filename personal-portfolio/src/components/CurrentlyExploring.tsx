"use client";

import { useEffect, useState } from "react";
import { currentlyExploring } from "@/data/research";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";

interface RepoInfo {
  name: string;
  description: string;
  language: string | null;
  url: string;
  updated: string;
}

const fallbackRepos: RepoInfo[] = [
  {
    name: "Nomi---Expense-Tracker",
    description: "Minimalist group expense tracker and debt simplifier built with Next.js, TypeScript, and Supabase.",
    language: "TypeScript",
    url: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    updated: "2026-10",
  },
  {
    name: "Hackathons",
    description: "Projects built during hackathons, showcasing rapid problem-solving and web technologies.",
    language: "HTML",
    url: "https://github.com/Bhumik1906/Hackathons",
    updated: "2026-12",
  },
  {
    name: "Web-Developement-Projects",
    description: "Collection of front-end web development projects with clean, responsive designs.",
    language: "JavaScript",
    url: "https://github.com/Bhumik1906/Web-Developement-Projects",
    updated: "2026-09",
  },
  {
    name: "Python-Projects",
    description: "Python projects, experiments, and practical solutions.",
    language: "Python",
    url: "https://github.com/Bhumik1906/Python-Projects",
    updated: "2026-08",
  },
  {
    name: "OOP-in-CPP",
    description: "C++ Object-Oriented Programming examples and practice programs.",
    language: "C++",
    url: "https://github.com/Bhumik1906/OOP-in-CPP",
    updated: "2025-09",
  },
];

const CURATED_NAMES = new Set(fallbackRepos.map((r) => r.name));

export default function CurrentlyExploringAndGitHub() {
  const [repos, setRepos] = useState<RepoInfo[]>(fallbackRepos);

  useEffect(() => {
    let active = true;
    const cacheKey = "bhumik_gh_repos_v1";
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as RepoInfo[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRepos(parsed);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    fetch("https://api.github.com/users/Bhumik1906/repos?sort=updated&per_page=15")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API error"))))
      .then((data: Array<{ name: string; description: string | null; language: string | null; html_url: string; pushed_at: string; fork: boolean }>) => {
        if (!active || !Array.isArray(data)) return;
        const filtered = data
          .filter((r) => !r.fork && CURATED_NAMES.has(r.name))
          .map((r) => {
            const fb = fallbackRepos.find((f) => f.name === r.name);
            return {
              name: r.name,
              description: r.description || fb?.description || "",
              language: r.language || fb?.language || null,
              url: r.html_url,
              updated: r.pushed_at ? r.pushed_at.slice(0, 7) : fb?.updated || "",
            };
          });
        if (filtered.length > 0) {
          setRepos(filtered);
          try {
            sessionStorage.setItem(cacheKey, JSON.stringify(filtered));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // Keep curated static fallback gracefully
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="exploring"
      className="section-padding relative border-t border-white/[0.06]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Currently Exploring */}
          <div className="lg:col-span-5">
            <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block mb-3">
              08 / INTERESTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-4">
              Currently Exploring
            </h2>
            <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed mb-7 max-w-md">
              An evolving set of technical, financial, and business domains guiding my learning and future projects.
            </p>

            <div className="flex flex-wrap gap-2">
              {currentlyExploring.map((topic) => (
                <span
                  key={topic}
                  className="text-xs px-3.5 py-2 rounded-full bg-white/[0.03] border border-white/10 text-[#e2e8f0] font-mono"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Selected GitHub Repositories */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono tracking-[0.25em] text-[#818cf8] uppercase block mb-1">
                  GITHUB // OPEN REPOSITORIES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Selected Code Repositories
                </h3>
              </div>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="text-xs font-mono text-[#a5b4fc] hover:text-white transition-colors shrink-0"
              >
                @Bhumik1906 ↗
              </a>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group hover:bg-white/[0.015] -mx-3 px-3 rounded-lg transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white group-hover:text-[#a5b4fc] transition-colors truncate">
                      {repo.name}
                    </div>
                    {repo.description && (
                      <p className="text-xs text-[#94a3b8] mt-0.5 line-clamp-1">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-[0.68rem] font-mono text-[#71717a] shrink-0">
                    {repo.language && (
                      <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[#cbd5e1]">
                        {repo.language}
                      </span>
                    )}
                    {repo.updated && <span>{repo.updated}</span>}
                    <span className="group-hover:text-white transition-colors">↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
