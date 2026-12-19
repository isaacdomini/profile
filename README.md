# isaacdomini.com — Personal Profile

Interactive personal profile and project showcase for **Isaac Domini** built with **Vite + React 19 + TypeScript + Tailwind CSS v4**.

## Features

- **3 Switchable Themes**: Midnight Studio (dark), Buckeye Paper (light), and CRT Terminal (retro), persisted in `localStorage`.
- **Interactive Physics Backdrop**: Cursor-reactive constellation canvas with click-to-spark bursts, Konami Code / Celebrate confetti Easter egg, and a pause toggle (respecting `prefers-reduced-motion`).
- **Playable Terminal (`isaac@isaacdomini.com:~`)**: Run commands like `whoami`, `projects --latest`, `homelab`, `volunteer`, `languages`, `contact`, `theme buckeye`, `party`, or `o-h`.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Jump to sections, open GitHub repositories, copy email, or switch themes from anywhere.
- **Dynamic GitHub Project Showcase**: Highlights Isaac's latest updated public repositories with live client-side sync from the GitHub REST API (`api.github.com/users/isaacdomini/repos`) backed by a verified build-time snapshot, plus search, language filters, and sorting.

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

- **Firebase Hosting**: `firebase.json` is configured to serve `dist/` with SPA rewrites.
- **Docker**: `docker compose up --build` builds and serves `dist/` via Nginx on port `1872`.
- **GitHub Pages**: `.github/workflows/deploy-pages.yml` builds and uploads `dist/` on pushes to `master`.
