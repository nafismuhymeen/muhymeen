"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { CloseIcon, DownloadIcon, MenuIcon } from "@/components/Icons";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-md md:px-lg lg:px-xl h-16 flex items-center justify-between gap-md">
        <div className="flex items-center gap-lg">
          <Link
            href="/"
            className="font-headline text-headline-sm text-on-surface tracking-tight hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span>
              {siteConfig.brand}
              <span className="text-primary">.</span>
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-xs pl-lg border-l border-outline">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span className="font-label text-label-md text-on-surface-variant">
              {siteConfig.availability}
            </span>
          </div>
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                link.href === "/#contact"
                  ? "hover:text-primary"
                  : "hover:text-on-surface"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.cvUrl}
            download={siteConfig.cvDownloadName}
            className="inline-flex items-center gap-xs border border-primary text-primary px-sm py-xs rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </nav>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-transparent text-on-surface border border-outline rounded-sm transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {menuOpen ? (
            <CloseIcon className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-outline bg-surface px-md py-md"
        >
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-xs pb-sm border-b border-outline mb-xs">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-on-surface-variant">
                {siteConfig.availability}
              </span>
            </div>
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-sm font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  index < navLinks.length - 1 ? "border-b border-outline" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.cvUrl}
              download={siteConfig.cvDownloadName}
              onClick={() => setMenuOpen(false)}
              className="mt-sm w-full inline-flex items-center justify-center gap-xs border border-primary text-primary px-md py-sm min-h-[44px] rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
