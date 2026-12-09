export interface NavLink {
  label: string;
  href: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface PracticeDetail {
  label: string;
  value: string;
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");

export const siteConfig = {
  brand: "MUHYMEEN",
  name: "Muhymeen",
  role: "Full-Stack Developer",
  title: "Muhymeen — Full-Stack Developer in Bangladesh",
  description:
    "Personal portfolio of Muhymeen, a full-stack developer in Bangladesh focused on building thoughtful, reliable and user-centered web applications.",
  location: "Chattogram, Bangladesh",
  country: "Bangladesh",
  availability: "Available for projects",
  openStatus: "Open to opportunities",
  email: "info@muhymeen.dev",
  cvUrl: "/cv.pdf",
  cvDownloadName: "Nafis-Muhymeen-Tarek-CV.pdf",
  githubUrl: "https://github.com/nafismuhymeen",
  linkedinUrl: "https://www.linkedin.com/in/nafis-muhymeen-tarek",
  copyright: "© 2026 Muhymeen. All rights reserved.",
} as const;

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const heroContent = {
  h1: "Muhymeen — Full-Stack Developer in Bangladesh",
  headlineLines: ["Building digital", "products with", "purpose."],
  description:
    "I'm Muhymeen, a full-stack developer focused on building thoughtful, reliable and user-centered web applications.",
  primaryCta: { label: "Explore my work", href: "/#work" },
  secondaryCta: { label: "Get in touch", href: "/#contact" },
  scrollLabel: "Scroll to explore",
} as const;

export const aboutContent = {
  eyebrow: "02 / ABOUT",
  heading: "A little about me.",
  lead: "I'm a full-stack software engineer based in Bangladesh who enjoys the intersection of solid backend architecture and clear, considered front-end interfaces.",
  paragraphs: [
    "Over the past few years, I've worked across the stack—designing relational schemas, building maintainable APIs, and crafting responsive web applications that feel calm and predictable to use. I care deeply about the details people notice only when they're missing: clean typography, fast response times, accessible markup, and code that stays readable months later.",
    "When I'm not shipping product features, I spend time refining personal tools, reading about interface systems, and exploring how editorial design principles translate to everyday software.",
  ],
  focusLabel: "CURRENT FOCUS",
  focusValue: "Frontend engineering · Backend architecture · Product development",
  aside: {
    eyebrow: "Practice",
    headlineLines: ["Clarity in code.", "Restraint in interface."],
    details: [
      {
        label: "Primary Focus",
        value: "Full-Stack Web Applications & API Systems",
      },
      {
        label: "Based In",
        value: "Bangladesh (UTC+6)",
      },
      {
        label: "Working Style",
        value: "Remote collaboration, async-friendly, product-minded",
      },
    ] satisfies PracticeDetail[],
  },
} as const;

export const contactContent = {
  eyebrow: "05 / CONTACT",
  heading: "Have something worth building?",
  description:
    "I'm always interested in meaningful projects, good engineering challenges and opportunities to collaborate.",
  ctaLabel: "Start a conversation",
  links: [
    {
      label: "Email",
      value: "info@muhymeen.dev",
      href: "mailto:info@muhymeen.dev",
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/nafis-muhymeen-tarek",
      href: "https://www.linkedin.com/in/nafis-muhymeen-tarek",
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/nafismuhymeen",
      href: "https://github.com/nafismuhymeen",
      external: true,
    },
  ] satisfies ContactLink[],
} as const;
