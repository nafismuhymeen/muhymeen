import { siteConfig } from "@/data/site";
import { NorthIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-outline bg-surface">
      <div className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-lg sm:gap-md">
        <div className="flex flex-wrap items-center gap-sm md:gap-md">
          <span className="font-headline text-headline-sm text-on-surface">
            {siteConfig.brand}
            <span className="text-primary">.</span>
          </span>
          <span className="font-label text-label-md text-on-surface-variant">
            {siteConfig.copyright}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-md md:gap-lg">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="py-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Email
          </a>
          <a
            href="#top"
            className="py-xs inline-flex items-center gap-xs font-label text-label-lg text-primary hover:text-on-surface transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>Back to top</span>
            <NorthIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
