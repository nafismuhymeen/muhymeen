import { Fragment } from "react";
import { aboutContent } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-section border-b border-outline scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {aboutContent.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {aboutContent.heading}
            </h2>
          </div>

          <div className="flex flex-col gap-md max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              {aboutContent.lead}
            </p>
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="font-body text-body-md text-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-outline pt-md mt-xs flex flex-col gap-xs max-w-prose">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {aboutContent.focusLabel}
            </span>
            <p className="font-body text-body-md text-on-surface">
              {aboutContent.focusValue}
            </p>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9 bg-surface-container border border-outline rounded-sm p-md md:p-lg flex flex-col gap-lg">
          <div className="border-b border-outline pb-md">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {aboutContent.aside.eyebrow}
            </span>
            <p className="font-headline text-headline-sm text-on-surface mt-xs">
              {aboutContent.aside.headlineLines.map((line, index) => (
                <Fragment key={line}>
                  {line}
                  {index < aboutContent.aside.headlineLines.length - 1 && (
                    <br />
                  )}
                </Fragment>
              ))}
            </p>
          </div>

          <dl className="flex flex-col gap-md">
            {aboutContent.aside.details.map((detail, index) => (
              <div
                key={detail.label}
                className={`flex flex-col gap-xs ${
                  index > 0 ? "pt-sm border-t border-outline" : ""
                }`}
              >
                <dt className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                  {detail.label}
                </dt>
                <dd className="font-body text-body-md text-on-surface">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
