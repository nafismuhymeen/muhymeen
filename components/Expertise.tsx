import { expertiseSection, skillCategories } from "@/data/skills";

export function Expertise() {
  const borderClasses = [
    "py-md md:py-lg sm:pr-md border-b lg:border-b-0 sm:border-r border-outline",
    "py-md md:py-lg sm:pl-md lg:px-md border-b lg:border-b-0 lg:border-r border-outline",
    "py-md md:py-lg sm:pr-md border-b sm:border-b-0 sm:border-r lg:px-md border-outline",
    "py-md md:py-lg sm:pl-md",
  ];

  return (
    <section
      id="expertise"
      className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-xl md:py-section border-b border-outline scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md lg:gap-lg mb-lg md:mb-xl">
        <div className="lg:col-span-6 flex flex-col gap-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-primary">
            {expertiseSection.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {expertiseSection.heading}
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex items-end">
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {expertiseSection.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-outline">
        {skillCategories.map((category, index) => (
          <div
            key={category.index}
            className={`${borderClasses[index] ?? "py-md md:py-lg"} flex flex-col gap-sm md:gap-md`}
          >
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              {category.index} / {category.title}
            </span>
            <ul className="flex flex-col gap-xs font-body text-body-md md:text-body-lg text-on-surface">
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
