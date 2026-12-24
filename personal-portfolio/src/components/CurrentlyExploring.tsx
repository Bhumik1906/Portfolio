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
    description:
      "Minimalist group expense tracker and debt simplifier built with Next.js, TypeScript, and Supabase.",
    language: "TypeScript",
    url: "https://github.com/Bhumik1906/Nomi---Expense-Tracker",
    updated: "2026-10",
  },
  {
    name: "Hackathons",
    description:
      "Projects built during hackathons, showcasing rapid problem-solving and web technologies.",
    language: "HTML",
    url: "https://github.com/Bhumik1906/Hackathons",
    updated: "2026-12",
  },
  {
    name: "Web-Developement-Projects",
    description:
      "Collection of front-end web development projects with clean, responsive designs.",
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
      id="exploring"
      className="section-padding border-b border-[#111318]/12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[0.72rem] font-mono tracking-[0.14em] text-[#0F5C4D] font-medium uppercase">
                08 / Interests
              </span>
              <span className="h-[1px] w-8 bg-[#0F5C4D]/30" />
            </div>
            <h2 className="font-serif-display text-4xl text-[#111318] leading-tight mb-4">
              Currently Exploring
            </h2>
            <p className="text-sm sm:text-base text-[#4B5262] leading-relaxed mb-7 max-w-md">
              An evolving set of technical, financial, and business domains guiding my learning and future projects.
            </p>
            <div className="flex flex-wrap gap-2">
              {currentlyExploring.map((topic) => (
                <span
                  key={topic}
                  className="text-xs font-mono px-3.5 py-2 rounded-md bg-white border border-[#111318]/12 text-[#111318]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <span className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#0F5C4D] block mb-1">
                  GitHub · Public Repositories
                </span>
                <h3 className="font-serif-display text-3xl text-[#111318] leading-none">
                  Selected Code Repositories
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
                      {repo.name}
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
