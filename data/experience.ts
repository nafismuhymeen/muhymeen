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
    period: "Jun 2025 — Present",
    company: "Arab Interface Technology",
    role: "Full Stack Developer · Riyadh, KSA",
    description:
      "Developing end-to-end full-stack web and desktop applications using React.js, Next.js, and Express.js. Designing backend APIs, authentication, and data handling services, leading development on selected modules, and deploying and maintaining production servers.",
    current: true,
  },
  {
    period: "Oct 2021 — Jun 2023",
    company: "Bespoke IT Ltd",
    role: "Full Stack Developer · Dhaka, Bangladesh",
    description:
      "Developed and maintained e-commerce web applications across frontend and backend. Built admin dashboards for managing products, users, and operations, implemented RESTful APIs, and optimized application performance and reliability.",
  },
];
