'use client';

import { useEffect, useState } from 'react';
import Magnetic from './Magnetic';
import { scrollToHash } from '@/lib/smoothScroll';
import { facts } from '@/content/education';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#labs', label: 'Labs' },
  { href: '#insights', label: 'Insights' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function go(href: string) {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      setOpen(false);
      scrollToHash(href);
    };
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
      <a href="#top" onClick={go('#top')} data-cursor="Top" className="font-grotesk text-sm font-semibold tracking-wide text-ivory">
        PA
      </a>

      <nav className="hidden items-center gap-8 rounded-full border border-ivory/10 bg-graphite/40 px-8 py-3 backdrop-blur-md md:flex">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={go(link.href)}
            data-cursor="Read"
            className={`font-mono text-[11px] uppercase tracking-wider transition-colors ${
              active === link.href ? 'text-champagne' : 'text-muted hover:text-ivory'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <Magnetic>
        <a
          href={facts.resumeHref}
          target="_blank"
          rel="noopener"
          data-cursor="Download"
          className="hidden rounded-full border border-champagne px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-champagne transition-colors hover:bg-champagne hover:text-obsidian md:inline-block"
        >
          Résumé
        </a>
      </Magnetic>

      <button
        aria-label="Open menu"
        onClick={() => setOpen((o) => !o)}
        className="flex flex-col gap-1.5 md:hidden"
      >
        <span className="h-px w-6 bg-ivory" />
        <span className="h-px w-6 bg-ivory" />
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full flex flex-col gap-1 bg-graphite p-6 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={go(link.href)}
              className="py-3 font-mono text-xs uppercase tracking-wider text-ivory"
            >
              {link.label}
            </a>
          ))}
          <a href={facts.resumeHref} target="_blank" rel="noopener" className="py-3 font-mono text-xs uppercase tracking-wider text-champagne">
            Résumé
          </a>
        </nav>
      )}
    </header>
  );
}
