import { useEffect, useState } from "react";
import { INITIAL_PROJECTS, PROFILE, type ProjectItem } from "../data/profile";

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

export interface RepoSyncState {
  projects: ProjectItem[];
  syncStatus: "loading" | "live" | "fallback";
  lastSyncedAt: string | null;
}

export function useGitHubRepos(): RepoSyncState {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [syncStatus, setSyncStatus] = useState<"loading" | "live" | "fallback">("loading");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function fetchLatest() {
      try {
        const res = await fetch(
          "https://api.github.com/users/" + PROFILE.handle + "/repos?per_page=100&sort=pushed",
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          }
        );
        if (!res.ok) throw new Error("GitHub API HTTP " + res.status);
        const data = (await res.json()) as GitHubApiRepo[];
        if (cancelled) return;

        const curatedMap = new Map(INITIAL_PROJECTS.map((p) => [p.name.toLowerCase(), p]));
        const merged: ProjectItem[] = [];
        const seen = new Set<string>();

        for (const repo of data) {
          if (repo.fork || repo.archived) continue;
          const key = repo.name.toLowerCase();
          if (key === "isaacdomini" || key === "bible_verse_voice" || key === "bible_verse") continue;

          const curated = curatedMap.get(key);
          seen.add(key);

          if (curated) {
            merged.push({
              ...curated,
              pushedAt: repo.pushed_at || curated.pushedAt,
              stars: repo.stargazers_count ?? curated.stars,
              language: repo.language || curated.language,
              homepageUrl: repo.homepage || curated.homepageUrl,
              description: curated.description || repo.description || "Personal repository on GitHub.",
            });
          } else if (repo.description || repo.stargazers_count > 0 || new Date(repo.pushed_at).getFullYear() >= 2022) {
            merged.push({
              name: repo.name,
              displayName: repo.name,
              description: repo.description || "Open-source personal project on GitHub.",
              url: repo.html_url,
              homepageUrl: repo.homepage || undefined,
              language: repo.language || "Other",
              pushedAt: repo.pushed_at,
              stars: repo.stargazers_count,
              category: "systems",
              highlights: repo.topics && repo.topics.length > 0
                ? repo.topics.slice(0, 3)
                : [repo.language || "GitHub"],
            });
          }
        }

        for (const curated of INITIAL_PROJECTS) {
          if (!seen.has(curated.name.toLowerCase())) {
            merged.push(curated);
          }
        }

        merged.sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());
        setProjects(merged);
        setSyncStatus("live");
        setLastSyncedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch {
        if (!cancelled) {
          setSyncStatus("fallback");
        }
      }
    }

    fetchLatest();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return { projects, syncStatus, lastSyncedAt };
}