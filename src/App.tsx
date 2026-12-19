import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  Command,
  Sparkles,
  MapPin,
  Pause,
  Play,
  ArrowDown,
  Palette,
} from "lucide-react";
import { PROFILE, type ThemeId } from "./data/profile";
import { useGitHubRepos } from "./hooks/useGitHubRepos";
import { ConstellationCanvas } from "./components/ConstellationCanvas";
import { InteractiveTerminal } from "./components/InteractiveTerminal";
import { CommandPalette } from "./components/CommandPalette";
import { ProjectsSection } from "./components/ProjectsSection";
import { JourneySection } from "./components/JourneySection";

const THEMES: Array<{ id: ThemeId; label: string }> = [
  { id: "studio", label: "Studio" },
  { id: "buckeye", label: "Buckeye" },
  { id: "terminal", label: "CRT" },
];

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem("isaac-theme");
    return saved === "buckeye" || saved === "terminal" ? saved : "studio";
  });
  const [paused, setPaused] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [celebrateCount, setCelebrateCount] = useState(0);
  const { projects, syncStatus, lastSyncedAt } = useGitHubRepos();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("isaac-theme", theme);
  }, [theme]);

  useEffect(() => {
    let konamiIdx = 0;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.key === KONAMI[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI.length) {
          konamiIdx = 0;
          setCelebrateCount((c) => c + 1);
        }
      } else {
        konamiIdx = 0;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.links.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative min-h-screen">
      <ConstellationCanvas theme={theme} paused={paused} celebrateCount={celebrateCount} />

      {/* Top Navigation */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md border-b"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "color-mix(in srgb, var(--bg) 78%, transparent)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="w-8 h-8 rounded-full border object-cover"
              style={{ borderColor: "var(--accent)" }}
            />
            <span className="font-semibold tracking-tight text-sm sm:text-base">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <a href="#projects" className="hover:opacity-100 opacity-85 transition-opacity">
              Projects
            </a>
            <a href="#journey" className="hover:opacity-100 opacity-85 transition-opacity">
              Journey
            </a>
            <a href="#connect" className="hover:opacity-100 opacity-85 transition-opacity">
              Connect
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Theme Switcher */}
            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-full border text-xs"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elev)" }}
              role="group"
              aria-label="Theme switcher"
            >
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className="px-2.5 py-1 rounded-full font-medium cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? "var(--accent)" : "transparent",
                      color: active ? "var(--accent-fg)" : "var(--text-muted)",
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile Theme Cycle */}
            <button
              type="button"
              onClick={() => {
                const idx = THEMES.findIndex((t) => t.id === theme);
                setTheme(THEMES[(idx + 1) % THEMES.length].id);
              }}
              aria-label="Switch theme"
              className="sm:hidden p-2 rounded-full border cursor-pointer"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              <Palette className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume background motion" : "Pause background motion"}
              title={paused ? "Resume background motion" : "Pause background motion"}
              className="p-2 rounded-full border cursor-pointer"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono-code cursor-pointer transition-colors hover:opacity-85"
              style={{ borderColor: "var(--border-strong)", color: "var(--text)" }}
            >
              <Command className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
              <span className="hidden sm:inline">Menu</span>
              <kbd className="text-[10px] opacity-70">⌘K</kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Intro */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono-code px-3.5 py-1.5 rounded-full border"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-card)" }}
                >
                  <MapPin className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                  <span>{PROFILE.location}</span>
                  <span style={{ color: "var(--border-strong)" }}>•</span>
                  <span style={{ color: "var(--accent-2)" }}>{PROFILE.company}</span>
                </div>

                <div>
                  <h1 className="font-display text-5xl sm:text-7xl leading-[1.03] tracking-tight">
                    Hey, I&apos;m{" "}
                    <span style={{ color: "var(--accent)" }} className="italic">
                      Isaac Domini
                    </span>
                    .
                  </h1>
                  <p className="mt-4 text-lg sm:text-xl font-medium leading-relaxed max-w-xl">
                    &ldquo;{PROFILE.bio}&rdquo;
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
                    Software Engineer &amp; Ohio State grad ({PROFILE.almaMater}) building
                    full-stack apps, AI sidecars, self-hosted homelab tools, and community games.
                    Click anywhere on the backdrop for sparks, or play with the live terminal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
                  >
                    Explore Latest Projects
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="surface-card inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        Copied Email!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" style={{ color: "var(--accent)" }} />
                        {PROFILE.links.email}
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="surface-card p-3 rounded-full"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="surface-card p-3 rounded-full"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={"mailto:" + PROFILE.links.email + "?Subject=Hello%20Isaac"}
                      aria-label="Email Isaac"
                      className="surface-card p-3 rounded-full"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive Terminal */}
              <div className="lg:col-span-5">
                <InteractiveTerminal
                  projects={projects}
                  onSwitchTheme={setTheme}
                  onCelebrate={() => setCelebrateCount((c) => c + 1)}
                />
              </div>
            </div>

            {/* Stat Strip */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {PROFILE.stats.map((s) => (
                <div key={s.label} className="surface-card rounded-2xl p-4 text-center">
                  <div className="font-display text-2xl sm:text-3xl" style={{ color: "var(--accent)" }}>
                    {s.value}
                  </div>
                  <div className="text-xs font-mono-code mt-1" style={{ color: "var(--text-muted)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProjectsSection
          projects={projects}
          syncStatus={syncStatus}
          lastSyncedAt={lastSyncedAt}
        />

        <JourneySection />

        {/* Connect Section */}
        <section id="connect" className="relative z-10 py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="surface-card rounded-3xl p-8 sm:p-12 text-center">
              <div
                className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider mb-4 px-3 py-1 rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--accent)" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Say Hello
              </div>
              <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
                Let&apos;s build something useful together.
              </h2>
              <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
                Whether you want to chat about software engineering, self-hosting, AI sidecars, or
                just say hi — my inbox and GitHub are always open.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={"mailto:" + PROFILE.links.email + "?Subject=Hello%20Isaac"}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
                >
                  <Mail className="w-4 h-4" />
                  Email {PROFILE.links.email}
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.links.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
                >
                  X / @isaacdomini
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 border-t py-8"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
            <span>·</span>
            <span>
              A member of the{" "}
              <a
                href={PROFILE.links.family}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
                style={{ color: "var(--accent)" }}
              >
                Thundathil Family
              </a>
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono-code">
            <button
              type="button"
              onClick={() => setCelebrateCount((c) => c + 1)}
              className="inline-flex items-center gap-1 cursor-pointer hover:opacity-100 opacity-80"
              style={{ color: "var(--accent)" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Celebrate
            </button>
            <span>·</span>
            <span>Press ⌘K for commands</span>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        projects={projects}
        onSwitchTheme={setTheme}
        onCelebrate={() => setCelebrateCount((c) => c + 1)}
      />
    </div>
  );
}
