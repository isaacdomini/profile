import { useMemo, useState } from "react";
import {
  Search,
  ExternalLink,
  GitBranch,
  Star,
  Clock,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
import { LANGUAGE_COLORS, PROFILE, type ProjectItem } from "../data/profile";

interface Props {
  projects: ProjectItem[];
  syncStatus: "loading" | "live" | "fallback";
  lastSyncedAt: string | null;
}

type SortMode = "recent" | "featured" | "stars";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ProjectsSection({ projects, syncStatus, lastSyncedAt }: Props) {
  const [search, setSearch] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [showAll, setShowAll] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      counts.set(p.language, (counts.get(p.language) || 0) + 1);
    }
    return [
      "All",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([lang]) => lang),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (selectedLang !== "All" && p.language !== selectedLang) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.displayName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortMode === "featured") {
        if (Boolean(b.featured) !== Boolean(a.featured)) {
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        }
      } else if (sortMode === "stars") {
        if (b.stars !== a.stars) return b.stars - a.stars;
      }
      return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
    });
  }, [projects, search, selectedLang, sortMode]);

  const visible = showAll || search.trim() || selectedLang !== "All"
    ? filtered
    : filtered.slice(0, 9);

  return (
    <section id="projects" className="relative z-10 py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider mb-3 px-3 py-1 rounded-full border"
              style={{ borderColor: "var(--border)", color: "var(--accent)" }}
            >
              <GitBranch className="w-3.5 h-3.5" />
              Personal Projects · Latest on GitHub
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
              Recently Built &amp; Updated
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
              From AI-powered media sidecars and baby photo albums to church puzzle games and
              self-hosted homelab stacks — sorted with my freshest GitHub pushes right up front.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono-code border"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              <span className="relative flex h-2 w-2">
                {syncStatus === "live" && (
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                )}
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{
                    backgroundColor:
                      syncStatus === "live"
                        ? "#34d399"
                        : syncStatus === "loading"
                          ? "#f59e0b"
                          : "#94a3b8",
                  }}
                />
              </span>
              {syncStatus === "live"
                ? "Live GitHub Sync" + (lastSyncedAt ? " · " + lastSyncedAt : "")
                : syncStatus === "loading"
                  ? "Syncing GitHub..."
                  : "Verified Snapshot"}
              {syncStatus === "loading" && <RefreshCw className="w-3 h-3 animate-spin" />}
            </div>

            <a
              href={PROFILE.links.github + "?tab=repositories&sort=pushed"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors hover:opacity-85"
              style={{ borderColor: "var(--border-strong)", color: "var(--accent)" }}
            >
              All Repos on GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="surface-card rounded-2xl p-4 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div
              className="flex items-center gap-2.5 flex-1 px-3.5 py-2 rounded-xl border"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects (e.g. Jellyfin, AI, Bible, Docker, TypeScript)..."
                aria-label="Filter projects"
                className="w-full bg-transparent outline-none text-sm"
                style={{ color: "var(--text)" }}
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-mono-code shrink-0" style={{ color: "var(--text-muted)" }}>
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="px-3 py-2 rounded-xl border text-xs font-mono-code outline-none cursor-pointer"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-elev)",
                  color: "var(--text)",
                }}
              >
                <option value="recent">Recently Updated</option>
                <option value="featured">Featured First</option>
                <option value="stars">Most Stars</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {languages.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    backgroundColor: active ? "var(--accent)" : "transparent",
                    color: active ? "var(--accent-fg)" : "var(--text-muted)",
                  }}
                >
                  {lang !== "All" && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-fg)"
                          : LANGUAGE_COLORS[lang] || LANGUAGE_COLORS.Other,
                      }}
                    />
                  )}
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {visible.length === 0 ? (
          <div className="surface-card rounded-2xl p-12 text-center">
            <p className="text-base font-medium">No matching repositories found.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedLang("All");
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((project) => {
              const langColor = LANGUAGE_COLORS[project.language] || LANGUAGE_COLORS.Other;
              return (
                <article
                  key={project.name}
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-lg leading-snug tracking-tight truncate">
                          {project.displayName}
                        </h3>
                        <p className="font-mono-code text-xs truncate" style={{ color: "var(--text-muted)" }}>
                          {PROFILE.handle}/{project.name}
                        </p>
                      </div>
                      {project.badge && (
                        <span
                          className="shrink-0 font-mono-code text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold"
                          style={{
                            backgroundColor: "var(--glow)",
                            color: "var(--accent)",
                          }}
                        >
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md border"
                          style={{
                            borderColor: "var(--border)",
                            color: "var(--text-muted)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="pt-3.5 border-t flex items-center justify-between gap-2 text-xs"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex items-center gap-3" style={{ color: "var(--text-muted)" }}>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: langColor }}
                        />
                        {project.language}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-code text-[11px]">
                        <Clock className="w-3 h-3" />
                        {formatDate(project.pushedAt)}
                      </span>
                      {project.stars > 0 && (
                        <span className="inline-flex items-center gap-0.5 font-mono-code text-[11px]">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {project.stars}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.homepageUrl && (
                        <a
                          href={project.homepageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold hover:underline"
                          style={{ color: "var(--accent-2)" }}
                        >
                          Live
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        Code
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!search.trim() && selectedLang === "All" && filtered.length > 9 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold border cursor-pointer transition-colors hover:opacity-85"
              style={{ borderColor: "var(--border-strong)", color: "var(--accent)" }}
            >
              {showAll
                ? "Show Compact Grid"
                : "Show All " + filtered.length + " Projects"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
