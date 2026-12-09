import Link from "next/link";
import { NorthEastIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl py-2xl md:py-section">
      <div className="max-w-2xl flex flex-col gap-md md:gap-lg">
        <span className="font-label text-label-md uppercase tracking-widest text-primary">
          404 / NOT FOUND
        </span>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Page not found.
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="pt-xs">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-xs bg-primary text-on-primary px-md py-sm min-h-[44px] rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Return home</span>
            <NorthEastIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
