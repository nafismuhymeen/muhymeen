export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string;
  current?: boolean;
}

export const experienceSection = {
  eyebrow: "04 / EXPERIENCE",
  heading: "Where I've worked.",
} as const;

export const experiences: ExperienceItem[] = [
  {
    period: "2024 — Present",
    company: "Dhaka Studio Systems",
    role: "Full-Stack Software Engineer",
    description:
      "Architected and shipped full-stack web applications using Next.js, TypeScript, and PostgreSQL. Owned API design, database migrations, and front-end component architecture in close collaboration with product designers.",
    current: true,
  },
  {
    period: "2022 — 2024",
    company: "Northbridge Digital",
    role: "Software Developer",
    description:
      "Built backend services with Node.js, NestJS, and ASP.NET Core alongside React client dashboards. Improved query reliability, introduced automated testing pipelines, and maintained containerized deployments with Docker.",
  },
  {
    period: "2021 — 2022",
    company: "Independent Practice",
    role: "Web Developer",
    description:
      "Partnered with small teams and founders to build responsive marketing sites, custom content workflows, and lightweight web tools using JavaScript, React, and MongoDB.",
  },
];
