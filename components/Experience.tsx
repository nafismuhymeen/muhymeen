import { experienceSection, experiences } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-section border-b border-outline scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl">
        <div className="lg:col-span-4 flex flex-col gap-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {experienceSection.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {experienceSection.heading}
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col border-t border-outline">
          {experiences.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="py-md md:py-lg border-b border-outline grid grid-cols-1 md:grid-cols-12 gap-xs md:gap-md items-baseline"
            >
              <div className="md:col-span-4 flex flex-col gap-xs">
                <span
                  className={`font-label text-label-md tabular-nums ${
                    item.current ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  {item.period}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {item.company}
                </h3>
              </div>
              <div className="md:col-span-8 flex flex-col gap-xs">
                <p className="font-label text-label-lg text-on-surface">
                  {item.role}
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
