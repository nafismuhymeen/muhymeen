import { Fragment } from "react";
import { heroContent, siteConfig } from "@/data/site";
import { SouthIcon } from "@/components/Icons";

export function Hero() {
  return (
    <section className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl pt-xl pb-2xl md:pt-3xl md:pb-section border-b border-outline scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl">
        <div className="lg:col-span-11 flex flex-col gap-md md:gap-lg">
          <div className="flex flex-wrap items-center gap-sm md:gap-md">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {heroContent.eyebrowRole}
            </span>
            <span className="text-outline" aria-hidden="true">
              /
            </span>
            <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
              {heroContent.eyebrowLocation}
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-[14ch] md:max-w-none">
            {heroContent.headlineLines.map((line, index) => (
              <Fragment key={line}>
                {line}
                {index < heroContent.headlineLines.length - 1 && (
                  <>
                    {" "}
                    <br className="hidden md:inline" />
                  </>
                )}
              </Fragment>
            ))}
          </h1>
        </div>

        <div className="lg:col-span-6 lg:col-start-1 flex flex-col gap-lg pt-xs md:pt-sm">
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            {heroContent.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-sm sm:gap-md pt-xs">
            <a
              href={heroContent.primaryCta.href}
              className="inline-flex items-center justify-center gap-xs bg-primary text-on-primary px-md py-sm min-h-[44px] rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{heroContent.primaryCta.label}</span>
              <SouthIcon className="w-4 h-4" />
            </a>

            <a
              href={heroContent.secondaryCta.href}
              className="inline-flex items-center justify-center gap-xs bg-transparent text-on-surface border border-outline px-md py-sm min-h-[44px] rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{heroContent.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end gap-md pt-md lg:pt-sm">
          <div className="border-t border-outline pt-md grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                Status
              </span>
              <div className="flex items-center gap-xs">
                <span
                  className="w-2 h-2 rounded-full bg-primary inline-block"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-on-surface">
                  {siteConfig.openStatus}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                Location
              </span>
              <span className="font-body text-body-md text-on-surface">
                {siteConfig.location}
              </span>
            </div>
          </div>

          <div className="pt-sm flex items-center gap-xs text-on-surface-variant">
            <SouthIcon className="w-4 h-4 text-primary" />
            <span className="font-label text-label-md uppercase tracking-widest">
              {heroContent.scrollLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
