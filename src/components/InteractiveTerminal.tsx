import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from "react";
import { Terminal, Sparkles } from "lucide-react";
import { PROFILE, type ProjectItem, type ThemeId } from "../data/profile";

interface Props {
  projects: ProjectItem[];
  onSwitchTheme: (theme: ThemeId) => void;
  onCelebrate: () => void;
}

interface Line {
  id: number;
  kind: "cmd" | "out" | "accent";
  text: string;
}

const QUICK_COMMANDS = [
  "whoami",
  "projects --latest",
  "homelab",
  "volunteer",
  "languages",
  "contact",
  "party",
  "help",
];

export function InteractiveTerminal({ projects, onSwitchTheme, onCelebrate }: Props) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState<Line[]>([
    { id: 1, kind: "accent", text: "Welcome to isaac@isaacdomini.com — interactive shell v2.0" },
    { id: 2, kind: "out", text: 'Type "help" or click any command chip below to explore.' },
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const append = (entries: Array<Omit<Line, "id">>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    const lower = trimmed.toLowerCase();
    const out: Array<Omit<Line, "id">> = [{ kind: "cmd", text: trimmed }];

    if (lower === "clear") {
      setLines([]);
      return;
    } else if (lower === "help") {
      out.push(
        { kind: "accent", text: "Available commands:" },
        { kind: "out", text: "  whoami             -> About Isaac Domini" },
        { kind: "out", text: "  projects --latest  -> 5 most recently updated GitHub repos" },
        { kind: "out", text: "  homelab            -> Self-hosted services & server tinkering" },
        { kind: "out", text: "  volunteer          -> Church & community service" },
        { kind: "out", text: "  languages          -> Spoken languages" },
        { kind: "out", text: "  contact            -> Email, GitHub, LinkedIn, X" },
        { kind: "out", text: "  theme [studio|buckeye|terminal] -> Switch site theme" },
        { kind: "out", text: "  party              -> Launch a celebration burst" },
        { kind: "out", text: "  clear              -> Clear terminal output" }
      );
    } else if (lower === "whoami") {
      out.push(
        { kind: "accent", text: PROFILE.name + " · " + PROFILE.role },
        { kind: "out", text: "Work: " + PROFILE.company + " (" + PROFILE.location + ")" },
        { kind: "out", text: "Alma Mater: " + PROFILE.almaMater },
        { kind: "out", text: 'Motto: "' + PROFILE.bio + '"' }
      );
    } else if (lower === "projects" || lower === "projects --latest") {
      out.push({ kind: "accent", text: "Latest updated public GitHub repos:" });
      for (const p of projects.slice(0, 5)) {
        const d = p.pushedAt.slice(0, 10);
        out.push({
          kind: "out",
          text: "  • " + p.name.padEnd(22, " ") + " [" + p.language + "] updated " + d,
        });
      }
    } else if (lower === "homelab") {
      out.push(
        { kind: "accent", text: "Self-hosted & homelab stack (github.com/isaacdomini/servers):" },
        { kind: "out", text: "  Media & Photos : Jellyfin (+ AI Sidecar RAG), Immich" },
        { kind: "out", text: "  Infra & Apps   : Frigate, Nextcloud, Beszel, Supabase, Forge, OpenVPN" },
        { kind: "out", text: "  Tooling        : Docker Compose, custom dotfiles, Go DDNS updater" }
      );
    } else if (lower === "volunteer") {
      out.push(
        { kind: "accent", text: "Community & Volunteering:" },
        { kind: "out", text: "  • IT Coordinator & Social Media Manager — St Mary's Syro Malabar Mission (2021–Present)" },
        { kind: "out", text: "  • Co-created SMYM Columbus Bible Games with his wife for Lent & Advent" },
        { kind: "out", text: "  • Social Media Rep — H2O OSU (2016–2017)" },
        { kind: "out", text: "  • Community Service — Ibadan International School & Agodi Gardens, Nigeria" }
      );
    } else if (lower === "languages") {
      out.push({
        kind: "out",
        text: "Spoken languages: " + PROFILE.languagesSpoken.join(" · "),
      });
    } else if (lower === "contact") {
      out.push(
        { kind: "out", text: "Email    : " + PROFILE.links.email },
        { kind: "out", text: "GitHub   : " + PROFILE.links.github },
        { kind: "out", text: "LinkedIn : " + PROFILE.links.linkedin },
        { kind: "out", text: "X        : " + PROFILE.links.x }
      );
    } else if (lower.startsWith("theme")) {
      const arg = lower.split(/s+/)[1];
      if (arg === "studio" || arg === "buckeye" || arg === "terminal") {
        onSwitchTheme(arg);
        out.push({ kind: "accent", text: "Switched theme to: " + arg });
      } else {
        out.push({ kind: "out", text: "Usage: theme [studio | buckeye | terminal]" });
      }
    } else if (lower === "party" || lower === "celebrate") {
      onCelebrate();
      out.push({ kind: "accent", text: "Launching confetti sparks! O-H! (I-O!)" });
    } else if (lower === "o-h" || lower === "oh") {
      onCelebrate();
      out.push({ kind: "accent", text: "I-O! Go Bucks!" });
    } else {
      out.push({
        kind: "out",
        text: 'Command not found: "' + trimmed + '". Try "help" or click a chip below.',
      });
    }

    append(out);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="surface-card rounded-2xl overflow-hidden flex flex-col">
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          <span
            className="ml-2 font-mono-code text-xs flex items-center gap-1.5"
            style={{ color: "var(--text-muted)" }}
          >
            <Terminal className="w-3.5 h-3.5" />
            isaac@isaacdomini.com:~
          </span>
        </div>
        <button
          type="button"
          onClick={() => runCommand("party")}
          className="text-xs font-mono-code inline-flex items-center gap-1 px-2 py-0.5 rounded-md cursor-pointer transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "var(--glow)",
            color: "var(--accent)",
          }}
        >
          <Sparkles className="w-3 h-3" />
          party
        </button>
      </div>

      <div
        ref={scrollRef}
        className="p-4 h-56 overflow-y-auto font-mono-code text-xs sm:text-[13px] space-y-1.5 leading-relaxed"
      >
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap break-words">
            {line.kind === "cmd" ? (
              <span>
                <span style={{ color: "var(--accent-2)" }}>$</span>{" "}
                <span style={{ color: "var(--text)" }}>{line.text}</span>
              </span>
            ) : line.kind === "accent" ? (
              <span style={{ color: "var(--accent)" }}>{line.text}</span>
            ) : (
              <span style={{ color: "var(--text-muted)" }}>{line.text}</span>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-2.5 border-t font-mono-code text-xs sm:text-[13px]"
        style={{ borderColor: "var(--border)" }}
      >
        <span style={{ color: "var(--accent-2)" }}>$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (try whoami, homelab, o-h)..."
          aria-label="Interactive terminal command input"
          className="w-full bg-transparent outline-none"
          style={{ color: "var(--text)" }}
        />
      </form>

      <div
        className="flex flex-wrap gap-1.5 px-4 py-2.5 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="font-mono-code text-[11px] px-2.5 py-1 rounded-full border cursor-pointer transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
