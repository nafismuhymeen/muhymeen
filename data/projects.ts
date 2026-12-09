export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  featured: boolean;
  image: ProjectImage;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    highlights: string[];
  };
}

export const projectsSection = {
  eyebrow: "01 / SELECTED WORK",
  heading: "Selected work.",
  description:
    "A selection of projects I've designed, developed and brought to life.",
} as const;

export const projects: Project[] = [
  {
    slug: "editorial-publishing-platform",
    title: "Editorial Publishing Platform",
    year: "2025",
    summary:
      "A full-stack digital publication system built for long-form writing, structured issue archiving, and distraction-free reading with server-rendered typography.",
    role: "Full-Stack Developer",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    image: {
      src: "/projects/featured-editorial.webp",
      alt: "Editorial Publishing Platform web application preview",
      width: 1280,
      height: 720,
    },
    liveUrl: "https://example.com/editorial-platform",
    githubUrl: "https://github.com/nafis",
    caseStudy: {
      overview:
        "Designed and engineered a digital publication platform tailored for independent writers and technical essays, prioritizing reading comfort and archival longevity.",
      challenge:
        "Existing publishing tools either bloated the reading experience with heavy client-side scripts or lacked structured issue-based navigation and relational taxonomy.",
      solution:
        "Built a server-rendered Next.js architecture backed by PostgreSQL with clean typographic hierarchy, instant search indexing, and an editorial drafting workflow.",
      highlights: [
        "Server-rendered article pages with minimal client JavaScript",
        "Relational schema for issues, essays, contributors, and citations",
        "Keyboard-accessible reading controls and print-friendly layout",
      ],
    },
  },
  {
    slug: "api-observability-console",
    title: "API Observability Console",
    year: "2024",
    summary:
      "Real-time request tracing, structured log filtering, and endpoint latency inspection built for backend engineering teams managing distributed services.",
    role: "Lead Engineer",
    stack: ["React", "NestJS", "PostgreSQL", "Docker"],
    featured: false,
    image: {
      src: "/projects/observability-console.webp",
      alt: "API Observability Console web application preview",
      width: 960,
      height: 720,
    },
    liveUrl: "https://example.com/observability-console",
    githubUrl: "https://github.com/nafis",
    caseStudy: {
      overview:
        "A lightweight observability dashboard giving engineering teams immediate visibility into API latency percentiles, error spikes, and request traces.",
      challenge:
        "High-volume log streams quickly overwhelmed naive table views, making it hard to isolate slow endpoints during incidents.",
      solution:
        "Implemented indexed query filtering in PostgreSQL with NestJS ingestion pipelines and a dense, high-contrast React inspection interface.",
      highlights: [
        "Sub-second trace filtering across status codes, routes, and latency",
        "Containerized local and production deployment via Docker",
        "Tabular numeric alignment for rapid metric scanning",
      ],
    },
  },
  {
    slug: "team-workspace-planner",
    title: "Team Workspace & Planner",
    year: "2024",
    summary:
      "Collaborative issue tracking and sprint planning interface designed around keyboard-first workflows and clean state synchronization.",
    role: "Full-Stack Developer",
    stack: ["TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    featured: false,
    image: {
      src: "/projects/workspace-planner.webp",
      alt: "Team Workspace and Planner web application preview",
      width: 960,
      height: 720,
    },
    liveUrl: "https://example.com/workspace-planner",
    githubUrl: "https://github.com/nafis",
    caseStudy: {
      overview:
        "A focused project planning tool built for small product teams who want fast issue triage without enterprise clutter.",
      challenge:
        "Traditional project trackers require excessive mouse navigation and lag when switching between backlog and active sprint views.",
      solution:
        "Created a keyboard-first command workflow with optimistic state updates and a clean Node.js + MongoDB persistence layer.",
      highlights: [
        "Keyboard shortcuts for issue creation, status changes, and assignment",
        "Optimistic UI updates with deterministic conflict resolution",
        "Structured sprint cycles with clear scope boundaries",
      ],
    },
  },
];
