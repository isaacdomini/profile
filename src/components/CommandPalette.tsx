import { useEffect, useState, useMemo } from "react";
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  Palette,
  Sparkles,
  CornerDownLeft,
  X,
} from "lucide-react";
import { PROFILE, type ProjectItem, type ThemeId } from "../data/profile";

interface Props {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  onSwitchTheme: (t: ThemeId) => void;
  onCelebrate: () => void;
}

interface Action {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

export function CommandPalette({ open, onClose, projects, onSwitchTheme, onCelebrate }: Props) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const actions = useMemo<Action[]>(() => {
    const base: Action[] = [
      {
        id: "jump-projects",
        group: "Navigate",
        label: "Jump to Latest GitHub Projects",
        hint: "#projects",
        run: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "jump-journey",
        group: "Navigate",
        label: "Jump to Journey & Community",
        hint: "#journey",
        run: () => {
          document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "copy-email",
        group: "Quick Actions",
        label: copied ? "Copied me@isaacdomini.com!" : "Copy Email (me@isaacdomini.com)",
        hint: "Clipboard",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.links.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "celebrate",
        group: "Quick Actions",
        label: "Launch Confetti Sparks",
        hint: "Fun",
        run: () => {
          onCelebrate();
          onClose();
        },
      },
      {
        id: "theme-studio",
        group: "Themes",
        label: "Theme: Midnight Studio (Dark)",
        hint: "studio",
        run: () => {
          onSwitchTheme("studio");
          onClose();
        },
      },
      {
        id: "theme-buckeye",
        group: "Themes",
        label: "Theme: Buckeye Paper (Light)",
        hint: "buckeye",
        run: () => {
          onSwitchTheme("buckeye");
          onClose();
        },
      },
      {
        id: "theme-terminal",
        group: "Themes",
        label: "Theme: CRT Terminal (Retro)",
        hint: "terminal",
        run: () => {
          onSwitchTheme("terminal");
          onClose();
        },
      },
      {
        id: "open-github",
        group: "Links",
        label: "Open GitHub (@isaacdomini)",
        hint: "External",
        run: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "External",
        run: () => {
          window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const projectActions: Action[] = projects.slice(0, 10).map((p) => ({
      id: "repo-" + p.name,
      group: "GitHub Projects",
      label: p.displayName + " (" + p.language + ")",
      hint: p.pushedAt.slice(0, 10),
      run: () => {
        window.open(p.url, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    return [...base, ...projectActions];
  }, [projects, copied, onClose, onSwitchTheme, onCelebrate]);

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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="surface-card w-full max-w-xl rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, themes, links, or actions..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: "var(--text)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-lg cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="text-center text-sm py-8" style={{ color: "var(--text-muted)" }}>
              No matching commands or repositories.
            </p>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm cursor-pointer transition-colors hover:bg-white/5"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {action.group === "Themes" ? (
                    <Palette className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                  ) : action.id === "celebrate" ? (
                    <Sparkles className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                  ) : action.id === "copy-email" ? (
                    copied ? (
                      <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                    )
                  ) : action.group === "GitHub Projects" || action.group === "Links" ? (
                    <ExternalLink className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                  ) : (
                    <CornerDownLeft className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                  )}
                  <span className="truncate">{action.label}</span>
                </span>
                <span
                  className="font-mono-code text-[11px] shrink-0 px-2 py-0.5 rounded-md border"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  {action.hint || action.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
