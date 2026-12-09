import Image from "next/image";
import Link from "next/link";
import { projects, projectsSection, type Project } from "@/data/projects";
import { CodeIcon, NorthEastIcon } from "@/components/Icons";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-lg">
      <Link
        href={`/work/${project.slug}/`}
        className="inline-flex items-center gap-xs py-xs font-label text-label-lg text-on-surface border-b border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <span>Case study</span>
        <NorthEastIcon className="w-4 h-4" />
      </Link>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-xs py-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span>Live project</span>
          <NorthEastIcon className="w-4 h-4" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          GitHub
        </a>
      )}
    </div>
  );
}

export function SelectedWork() {
  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const secondaryProjects = projects.filter(
    (p) => p.slug !== featuredProject.slug
  );

  return (
    <section
      id="work"
      className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-section border-b border-outline scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md lg:gap-lg mb-lg md:mb-2xl items-end">
        <div className="lg:col-span-7 flex flex-col gap-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {projectsSection.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {projectsSection.heading}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {projectsSection.description}
          </p>
        </div>
      </div>

      {/* Featured Project */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl pb-xl mb-xl border-b border-outline items-start">
        <div className="lg:col-span-8 bg-surface-container border border-outline rounded-sm overflow-hidden">
          <div className="aspect-video w-full overflow-hidden">
            <Image
              src={featuredProject.image.src}
              alt={featuredProject.image.alt}
              width={featuredProject.image.width}
              height={featuredProject.image.height}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between gap-lg h-full">
          <div className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm border-b border-outline pb-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                Featured Project
              </span>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                {featuredProject.year}
              </span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface">
              <Link
                href={`/work/${featuredProject.slug}/`}
                className="hover:text-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {featuredProject.title}
              </Link>
            </h3>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {featuredProject.summary}
            </p>

            <dl className="grid grid-cols-1 gap-sm pt-sm border-t border-outline">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs sm:gap-sm">
                <dt className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  Role
                </dt>
                <dd className="font-label text-label-lg text-on-surface sm:text-right">
                  {featuredProject.role}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-xs sm:gap-sm">
                <dt className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  Stack
                </dt>
                <dd className="font-label text-label-lg text-on-surface sm:text-right">
                  {featuredProject.stack.join(", ")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-lg pt-md border-t border-outline">
            <Link
              href={`/work/${featuredProject.slug}/`}
              className="inline-flex items-center gap-xs py-xs text-on-surface border-b border-primary transition-colors duration-state-change ease-state-change hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span className="font-label text-label-lg">Case study</span>
              <NorthEastIcon className="w-4 h-4" />
            </Link>
            {featuredProject.liveUrl && (
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs py-xs text-on-surface-variant border-b border-transparent transition-colors duration-state-change ease-state-change hover:text-on-surface hover:border-outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">Live project</span>
                <NorthEastIcon className="w-4 h-4" />
              </a>
            )}
            {featuredProject.githubUrl && (
              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-xs py-xs text-on-surface-variant border-b border-transparent transition-colors duration-state-change ease-state-change hover:text-on-surface hover:border-outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="font-label text-label-lg">GitHub</span>
                <CodeIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Asymmetric Secondary Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {secondaryProjects.map((project, index) => (
          <article
            key={project.slug}
            className={`flex flex-col gap-md ${
              index === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-2xl"
            }`}
          >
            <div className="bg-surface-container border border-outline rounded-sm overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-sm pt-xs">
              <div className="flex items-center justify-between gap-md">
                <h3 className="font-headline text-headline-md text-on-surface">
                  <Link
                    href={`/work/${project.slug}/`}
                    className="hover:text-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {project.title}
                  </Link>
                </h3>
                <span className="font-label text-label-md text-on-surface-variant tabular-nums shrink-0">
                  {project.year}
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                {project.summary}
              </p>

              <div
                className={`flex flex-col pt-sm border-t border-outline mt-xs ${
                  index === 0
                    ? "sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-sm sm:gap-md"
                    : "gap-sm"
                }`}
              >
                <div className="flex flex-wrap items-center gap-xs sm:gap-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Role: <span className="text-on-surface">{project.role}</span>
                  </span>
                  <span className="text-outline" aria-hidden="true">
                    /
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {project.stack.join(", ")}
                  </span>
                </div>
                <ProjectLinks project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
