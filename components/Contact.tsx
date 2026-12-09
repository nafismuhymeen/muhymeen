import { contactContent, siteConfig } from "@/data/site";
import { NorthEastIcon } from "@/components/Icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-section scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-end">
        <div className="lg:col-span-8 flex flex-col gap-md md:gap-lg">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {contactContent.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {contactContent.heading}
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            {contactContent.description}
          </p>
          <div className="pt-xs">
            <a
              href={`mailto:${siteConfig.email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-xs bg-primary text-on-primary px-lg py-sm min-h-[44px] rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{contactContent.ctaLabel}</span>
              <NorthEastIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col border-t border-outline">
          {contactContent.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="py-md min-h-[56px] border-b border-outline flex items-center justify-between gap-md group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                  {link.label}
                </span>
                <span className="font-body text-body-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                  {link.value}
                </span>
              </div>
              <NorthEastIcon className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors duration-state-change shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
