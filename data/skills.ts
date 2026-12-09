export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
}

export const expertiseSection = {
  eyebrow: "03 / EXPERTISE",
  heading: "Tools I work with.",
  description:
    "A focused stack chosen for type safety, predictable performance, and long-term maintainability.",
} as const;

export const skillCategories: SkillCategory[] = [
  {
    index: "01",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "ASP.NET Core"],
  },
  {
    index: "03",
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    index: "04",
    title: "Tools",
    items: ["Git", "GitHub", "Docker", "Supabase"],
  },
];
