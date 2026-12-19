export type ThemeId = "studio" | "buckeye" | "terminal";

export interface ProjectItem {
  name: string;
  displayName: string;
  description: string;
  url: string;
  homepageUrl?: string;
  language: string;
  pushedAt: string;
  stars: number;
  featured?: boolean;
  category: "ai" | "web-mobile" | "homelab" | "systems" | "classic";
  highlights: string[];
  badge?: string;
}

export const PROFILE = {
  name: "Isaac Domini",
  handle: "isaacdomini",
  role: "Software Engineer",
  company: "CoverMyMeds (McKesson)",
  location: "Columbus, Ohio",
  almaMater: "The Ohio State University '17",
  bio: "I make software with people to make life easier for people.",
  extendedBio:
    "Software engineer based in the Columbus, Ohio area, building healthcare software at CoverMyMeds (McKesson) by day and tinkering with AI sidecars, self-hosted homelab infrastructure, mobile/web apps, and community games by night.",
  avatarUrl: "https://avatars.githubusercontent.com/u/7013557?v=4",
  links: {
    github: "https://github.com/isaacdomini",
    linkedin: "https://www.linkedin.com/in/isaacdomini/",
    x: "https://x.com/isaacdomini",
    email: "me@isaacdomini.com",
    website: "https://isaacdomini.com",
    family: "https://thundathil.family/",
  },
  languagesSpoken: ["English", "Malayalam", "French"],
  stats: [
    { label: "GitHub Public Repos", value: "38+" },
    { label: "Based In", value: "Columbus, OH" },
    { label: "Alma Mater", value: "tOSU '17" },
    { label: "Languages Spoken", value: "3" },
  ],
};

export const JOURNEY = [
  {
    period: "Current",
    title: "Software Engineer",
    org: "CoverMyMeds · McKesson",
    location: "Columbus, Ohio",
    summary:
      "Building software with people to make life easier for people in healthcare technology.",
    tags: ["Software Engineering", "Healthcare Tech", "Agile / Scrum"],
  },
  {
    period: "Jul 2021 – Present",
    title: "IT Coordinator & Social Media Manager",
    org: "St Mary's Syro Malabar Mission",
    location: "Columbus, Ohio",
    summary:
      "Leading technology initiatives, digital outreach, and community apps — including co-creating SMYM Bible Games with his wife for Lent and Advent.",
    tags: ["Volunteer", "Community Tech", "Web & Mobile"],
  },
  {
    period: "2013 – 2017",
    title: "Computer Science & Engineering",
    org: "The Ohio State University",
    location: "Columbus, Ohio",
    summary:
      "Honors Engineering & CSE coursework spanning software design, data structures, systems, databases, and web apps. Active in IEEE Computer Society, Engineering Learning Community, and H2O OSU.",
    tags: ["tOSU 2017", "IEEE CS", "FEH Robot Competition"],
  },
  {
    period: "2010 – 2012",
    title: "Community Service & Animal Welfare Volunteer",
    org: "Ibadan International School & Agodi Gardens",
    location: "Ibadan, Nigeria",
    summary:
      "Participated in education fundraising and awareness initiatives, and helped build new shelters for animals at Agodi Gardens.",
    tags: ["Community Service", "Global Roots"],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Scrum Master Certified (SMC)",
    issuer: "Scrum Alliance",
    year: "2019",
  },
  {
    title: "MEAN Stack & MongoDB Development",
    issuer: "Lynda.com",
    year: "2017",
  },
  {
    title: "The President's Award of Education",
    issuer: "President of the United States of America",
    year: "2013",
  },
  {
    title: "International Certificate of Education",
    issuer: "University of Cambridge",
    year: "2012",
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    name: "dotfiles",
    displayName: "Dotfiles & Server Bootstrap",
    description:
      "Personal Linux, macOS, and server configuration files (.vimrc, .zshrc, .aliasrc) with automated bootstrap scripts for fresh machines.",
    url: "https://github.com/isaacdomini/dotfiles",
    language: "Shell",
    pushedAt: "2026-12-08T00:00:00Z",
    stars: 0,
    featured: true,
    category: "homelab",
    highlights: ["Shell", "Arch / Ubuntu / macOS", "Vim & Zsh"],
    badge: "Latest Push",
  },
  {
    name: "servers",
    displayName: "Homelab & Self-Hosted Stack",
    description:
      "Self-hosted infrastructure definitions running Jellyfin, Immich, Frigate, Nextcloud, Beszel, Supabase, Forge, OpenVPN, and reverse proxies.",
    url: "https://github.com/isaacdomini/servers",
    language: "HTML",
    pushedAt: "2026-11-12T00:00:00Z",
    stars: 0,
    featured: true,
    category: "homelab",
    highlights: ["Docker Compose", "Jellyfin & Immich", "Self-Hosted"],
    badge: "Homelab",
  },
  {
    name: "littlelight",
    displayName: "Tinyglow (littlelight)",
    description:
      "Private, AI-organized baby photo album built as a full-stack TypeScript pnpm monorepo with Fastify API, pg-boss worker, React + Ionic mobile web, and AI model adapters.",
    url: "https://github.com/isaacdomini/littlelight",
    language: "TypeScript",
    pushedAt: "2026-10-13T00:00:00Z",
    stars: 0,
    featured: true,
    category: "ai",
    highlights: ["TypeScript Monorepo", "Fastify + React/Ionic", "AI Adapters"],
    badge: "Featured AI",
  },
  {
    name: "jellyfin-ai-sidecar",
    displayName: "Jellyfin AI Sidecar",
    description:
      "Intelligent RAG backend service for Jellyfin Media Server that indexes video subtitles and dialogue using pgvector embeddings for instant semantic search and scene discovery.",
    url: "https://github.com/isaacdomini/jellyfin-ai-sidecar",
    language: "Python",
    pushedAt: "2026-10-11T00:00:00Z",
    stars: 0,
    featured: true,
    category: "ai",
    highlights: ["Python", "RAG & pgvector", "Jellyfin Webhooks"],
    badge: "Featured AI",
  },
  {
    name: "smymcolumbuschallenge",
    displayName: "SMYM Columbus Bible Games",
    description:
      "Daily Christian-themed puzzle games (Wordle, Connections, Crossword, Verse Scramble & leaderboards) created with his wife for the SMYM Columbus church community across web, iOS, and Android.",
    url: "https://github.com/isaacdomini/smymcolumbuschallenge",
    homepageUrl: "https://smym-bible-games.columbuschurch.org/",
    language: "TypeScript",
    pushedAt: "2026-05-02T00:00:00Z",
    stars: 0,
    featured: true,
    category: "web-mobile",
    highlights: ["React + Tailwind", "PostgreSQL + Express", "Capacitor iOS/Android"],
    badge: "Live App",
  },
  {
    name: "versevoice-ios",
    displayName: "VerseVoice iOS",
    description:
      "Native iOS application written in Swift for exploring and interacting with scripture on mobile.",
    url: "https://github.com/isaacdomini/versevoice-ios",
    language: "Swift",
    pushedAt: "2025-10-12T00:00:00Z",
    stars: 0,
    featured: true,
    category: "web-mobile",
    highlights: ["Swift", "Xcode / iOS", "Mobile"],
  },
  {
    name: "profile",
    displayName: "isaacdomini.com (This Site)",
    description:
      "Interactive personal home page with switchable studio/paper/CRT themes, live GitHub project sync, command palette, physics hero canvas, and playable terminal.",
    url: "https://github.com/isaacdomini/profile",
    homepageUrl: "https://isaacdomini.com",
    language: "TypeScript",
    pushedAt: "2026-10-06T00:00:00Z",
    stars: 0,
    featured: false,
    category: "web-mobile",
    highlights: ["React 19 + Vite", "Tailwind CSS v4", "GitHub Live Sync"],
  },
  {
    name: "api-node-ts-express-skeleton",
    displayName: "Node + TS Express API Skeleton",
    description:
      "Production-minded starter API template built with Node.js, TypeScript, Express, Knex migrations, and Docker Compose.",
    url: "https://github.com/isaacdomini/api-node-ts-express-skeleton",
    language: "TypeScript",
    pushedAt: "2023-01-11T00:00:00Z",
    stars: 0,
    category: "systems",
    highlights: ["Node.js + Express", "Knex", "Docker"],
  },
  {
    name: "mustwastetime-ui",
    displayName: "MustWasteTime",
    description: "Don't you wanna waste time? Interactive Vue frontend built for playful web distractions.",
    url: "https://github.com/isaacdomini/mustwastetime-ui",
    homepageUrl: "https://mustwastetime.com",
    language: "Vue",
    pushedAt: "2022-12-12T00:00:00Z",
    stars: 1,
    category: "web-mobile",
    highlights: ["Vue.js", "Fun Web App"],
  },
  {
    name: "MarioGame",
    displayName: "Super Mario Bros in C#",
    description:
      "Full implementation of Super Mario Bros written in C# using the MonoGame framework with custom level loading and sprite factories.",
    url: "https://github.com/isaacdomini/MarioGame",
    language: "C#",
    pushedAt: "2022-10-11T00:00:00Z",
    stars: 1,
    category: "classic",
    highlights: ["C#", "MonoGame", "Game Dev"],
  },
  {
    name: "cd-ddns-updater",
    displayName: "CD DDNS Updater",
    description:
      "Containerized Go utility for keeping dynamic DNS records automatically synced from a home router.",
    url: "https://github.com/isaacdomini/cd-ddns-updater",
    language: "Go",
    pushedAt: "2022-02-15T00:00:00Z",
    stars: 0,
    category: "homelab",
    highlights: ["Go", "Docker", "Networking"],
  },
  {
    name: "cs-java",
    displayName: "CS Fundamentals (Java)",
    description:
      "Java package with clean implementations of classic computer science data structures and algorithms, complete with Maven build and Javadoc.",
    url: "https://github.com/isaacdomini/cs-java",
    language: "Java",
    pushedAt: "2021-08-04T00:00:00Z",
    stars: 1,
    category: "classic",
    highlights: ["Java", "Algorithms", "Data Structures"],
  },
  {
    name: "SGK-App",
    displayName: "Susan G. Komen Support App",
    description:
      "Social breast cancer survivor support application created at Code for Good 2016 combining a Rails profile app with a real-time Node/Express/Socket.IO chat service.",
    url: "https://github.com/isaacdomini/SGK-App",
    language: "Ruby",
    pushedAt: "2021-03-04T00:00:00Z",
    stars: 0,
    category: "classic",
    highlights: ["Ruby on Rails", "Socket.IO", "Code for Good 2016"],
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Swift: "#f05138",
  Shell: "#89e051",
  Go: "#00add8",
  Vue: "#41b883",
  "C#": "#178600",
  Java: "#b07219",
  Ruby: "#701516",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  Other: "#94a3b8",
};
