"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { scrollToHash } from "@/lib/smoothScroll";
import { facts } from "@/content/education";
import LocalTime from "./LocalTime";
import ThemePull, { ThemeButton } from "./ThemePull";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "My story" },
  { href: "#insights", label: "Newsletter" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ initial = "#top" }: { initial?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!document.querySelector(href)) return;
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 px-6 backdrop-blur-md transition-colors duration-400 md:px-10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
          <nav aria-label="Main" className="hidden gap-6 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={go(link.href)}
                aria-current={active === link.href ? "true" : undefined}
                className={`border-b py-1 text-[15px] transition-colors ${
                  active === link.href
                    ? "border-ink"
                    : "border-transparent text-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/"
            onClick={go("#top")}
            className="font-semibold lg:hidden"
          >
            Paridhi Agarwal
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <LocalTime dateClassName="hidden min-[1160px]:flex" />
              <a
                href={facts.resumeHref}
                target="_blank"
                rel="noopener"
                className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper"
              >
                Resume
              </a>
            </div>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
            {/* Same size and place on every screen, and it hangs inside the header so it never covers the page. */}
            <div className="relative h-16 w-8 self-start">
              <ThemePull
                length={14}
                className="absolute top-0 -left-1 origin-top scale-[.8]"
              />
            </div>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="flex flex-col pb-6 lg:hidden"
          >
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={go(link.href)}
                className="border-b border-line py-3 text-lg"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={facts.resumeHref}
              target="_blank"
              rel="noopener"
              className="border-b border-line py-3 text-lg"
            >
              Resume
            </a>
            <ThemeButton className="py-3 text-left text-lg" />
          </nav>
        )}
      </header>
    </>
  );
}
