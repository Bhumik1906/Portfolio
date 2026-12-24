"use client";

import { useEffect, useState } from "react";
import { currentlyGroups, currentlyLastUpdated } from "@/data/research";
import { personalInfo } from "@/data/personal";
import Container from "@/components/ui/Container";

interface RepoInfo {
  name: string;
  displayName: string;
  description: string;
  language: string | null;
  url: string;
  updated: string;
}

const fallbackRepos: RepoInfo[] = [
  {
    name: "Nomi---Expense-Tracker",
    displayName: "Nomi — Expense Tracker",
    description:
      "Minimalist group expense tracker and debt simplifier built with Next.js, TypeScript, and Supabase.",
    language: "TypeScript",
    url: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    updated: "2026-10",
  },
  {
    name: "Hackathons",
    displayName: "Hackathons Collection",
    description:
      "Projects built during hackathons, showcasing rapid problem-solving and web technologies.",
    language: "HTML",
    url: "https://github.com/Bhumik1906/Hackathons",
    updated: "2026-12",
  },
  {
    name: "Web-Developement-Projects",
    displayName: "Web Development Projects",
    description:
      "Front-end web development projects with clean, responsive designs.",
    language: "JavaScript",
    url: "https://github.com/Bhumik1906/Web-Developement-Projects",
    updated: "2026-09",
  },
  {
    name: "Python-Projects",
    displayName: "Python Projects",
    description: "Python experiments, coursework scripts, and practical utilities.",
    language: "Python",
    url: "https://github.com/Bhumik1906/Python-Projects",
    updated: "2026-08",
  },
  {
    name: "OOP-in-CPP",
    displayName: "OOP in C++",
    description:
      "C++ Object-Oriented Programming examples and practice programs.",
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
    const cacheKey = "bhumik_gh_repos_v2";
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
      .then(
        (
          data: Array<{
            name: string;
            description: string | null;
            language: string | null;
            html_url: string;
            pushed_at: string;
            fork: boolean;
          }>
        ) => {
          if (!active || !Array.isArray(data)) return;
          const filtered = data
            .filter((r) => !r.fork && CURATED_NAMES.has(r.name))
            .map((r) => {
              const fb = fallbackRepos.find((f) => f.name === r.name);
              return {
                name: r.name,
                displayName: fb?.displayName || r.name,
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
        }
      )
      .catch(() => {
        // Keep static fallback gracefully
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="currently"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Currently */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[0.72rem] font-mono tracking-[0.14em] text-[#0F5C4D] font-medium uppercase">
                07 / Currently
              </span>
              <span className="h-[1px] w-8 bg-[#0F5C4D]/30" />
            </div>
            <h2 className="font-serif-display text-4xl text-[#111318] leading-tight">
              What I&apos;m focused on
            </h2>
            <p className="text-xs font-mono text-[#6B7280] mt-2 mb-7">
              Last updated: {currentlyLastUpdated}
            </p>

            <div className="space-y-6">
              {currentlyGroups.map((group) => (
                <div
                  key={group.label}
                  className="pt-4 border-t border-[#111318]/10"
                >
                  <h3 className="text-[0.68rem] font-mono uppercase tracking-[0.16em] text-[#0F5C4D] mb-2">
                    {group.label}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#374151]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* GitHub */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <span className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#0F5C4D] block mb-1">
                  GitHub · Selected Repositories
                </span>
                <h3 className="font-serif-display text-3xl text-[#111318] leading-none">
                  Code &amp; Experiments
                </h3>
              </div>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#0F5C4D] hover:underline underline-offset-4 shrink-0"
              >
                @Bhumik1906 ↗
              </a>
            </div>

            <div className="bg-white border border-[#111318]/12 rounded-xl divide-y divide-[#111318]/10 overflow-hidden">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF9F6] transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#111318] group-hover:text-[#0F5C4D] transition-colors truncate">
                      {repo.displayName}
                    </div>
                    {repo.description && (
                      <p className="text-xs text-[#4B5262] mt-0.5 line-clamp-1">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-[0.68rem] font-mono text-[#6B7280] shrink-0">
                    {repo.language && (
                      <span className="px-2 py-0.5 rounded bg-[#F3F1EC] text-[#111318]">
                        {repo.language}
                      </span>
                    )}
                    {repo.updated && <span>{repo.updated}</span>}
                    <span className="group-hover:text-[#0F5C4D]">↗</span>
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
