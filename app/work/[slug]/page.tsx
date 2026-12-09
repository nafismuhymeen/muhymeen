import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { siteConfig, siteUrl } from "@/data/site";
import { CodeIcon, NorthEastIcon } from "@/components/Icons";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const canonicalPath = `/work/${project.slug}/`;

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [project.image.src],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: `${siteUrl}/#work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/work/${project.slug}/`,
      },
    ],
  };

  return (
    <article className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-2xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-lg md:mb-xl">
        <ol className="flex flex-wrap items-center gap-xs font-label text-label-md uppercase tracking-widest text-on-surface-variant">
          <li>
            <Link
              href="/"
              className="hover:text-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li>
            <Link
              href="/#work"
              className="hover:text-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Work
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary" aria-current="page">
            {project.title}
          </li>
        </ol>
      </nav>

      <header className="grid grid-cols-1 lg:grid-cols-12 gap-lg pb-xl border-b border-outline">
        <div className="lg:col-span-8 flex flex-col gap-md">
          <span className="font-label text-label-md uppercase tracking-widest text-primary tabular-nums">
            Case Study · {project.year}
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {project.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            {project.summary}
          </p>
        </div>

        <dl className="lg:col-span-4 flex flex-col justify-end gap-sm border-t lg:border-t-0 lg:border-l border-outline pt-md lg:pt-0 lg:pl-lg">
          <div className="flex flex-col gap-xs">
            <dt className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
              Role
            </dt>
            <dd className="font-label text-label-lg text-on-surface">
              {project.role}
            </dd>
          </div>
          <div className="flex flex-col gap-xs pt-sm border-t border-outline">
            <dt className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
              Stack
            </dt>
            <dd className="font-label text-label-lg text-on-surface">
              {project.stack.join(", ")}
            </dd>
          </div>
          <div className="flex flex-wrap items-center gap-lg pt-sm border-t border-outline">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs py-xs text-on-surface border-b border-primary transition-colors duration-state-change hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">Live project</span>
                <NorthEastIcon className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs py-xs text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">GitHub</span>
                <CodeIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </dl>
      </header>

      <div className="my-xl bg-surface-container border border-outline rounded-sm overflow-hidden">
        <div className="aspect-video w-full overflow-hidden">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            priority
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl pt-md">
        <div className="lg:col-span-8 flex flex-col gap-xl">
          <section className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Overview
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.caseStudy.overview}
            </p>
          </section>

          <section className="flex flex-col gap-sm pt-lg border-t border-outline">
            <h2 className="font-headline text-headline-sm text-on-surface">
              The Challenge
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.caseStudy.challenge}
            </p>
          </section>

          <section className="flex flex-col gap-sm pt-lg border-t border-outline">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Architecture &amp; Solution
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.caseStudy.solution}
            </p>
          </section>
        </div>

        <aside className="lg:col-span-4 bg-surface-container border border-outline rounded-sm p-md md:p-lg h-fit flex flex-col gap-md">
          <h2 className="font-label text-label-md uppercase tracking-widest text-primary">
            Key Highlights
          </h2>
          <ul className="flex flex-col gap-sm font-body text-body-md text-on-surface">
            {project.caseStudy.highlights.map((highlight) => (
              <li
                key={highlight}
                className="pt-sm border-t border-outline first:border-t-0 first:pt-0"
              >
                {highlight}
              </li>
            ))}
          </ul>
          <div className="pt-md border-t border-outline">
            <Link
              href="/#work"
              className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>Back to all projects</span>
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
