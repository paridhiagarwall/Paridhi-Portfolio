'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { scrollToHash } from '@/lib/smoothScroll';
import { facts } from '@/content/education';
import ThemePull, { ThemeButton } from './ThemePull';

const LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'My story' },
  { href: '#insights', label: 'Newsletter' },
  { href: '#contact', label: 'Contact' },
];

function subscribeMinute(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const puneTime = () =>
  new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });

export default function Nav({ initial = '#top' }: { initial?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(initial);
  const time = useSyncExternalStore(subscribeMinute, puneTime, () => '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px' }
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
      <ThemePull />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 px-6 backdrop-blur-md transition-colors duration-400 md:px-10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
          <nav aria-label="Main" className="hidden gap-6 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={`/${link.href}`}
                onClick={go(link.href)}
                aria-current={active === link.href ? 'true' : undefined}
                className={`border-b py-1 text-[15px] transition-colors ${
                  active === link.href ? 'border-ink' : 'border-transparent text-soft hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/" onClick={go('#top')} className="font-semibold lg:hidden">
            Paridhi Agarwal
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <p className="min-w-36 rounded-xl border border-line px-3.5 py-1.5 text-center text-sm text-soft">
              Pune <span className="ml-1 font-medium text-ink tabular-nums">{time}</span>
            </p>
            <a
              href={facts.resumeHref}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper"
            >
              Résumé
            </a>
            <ThemeButton className="rounded-full border border-line px-3 py-2 text-sm xl:hidden" />
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full border border-line px-4 py-2 text-sm font-medium lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Main" className="flex flex-col pb-6 lg:hidden">
            {LINKS.map((link) => (
              <Link key={link.href} href={`/${link.href}`} onClick={go(link.href)} className="border-b border-line py-3 text-lg">
                {link.label}
              </Link>
            ))}
            <a href={facts.resumeHref} target="_blank" rel="noopener" className="border-b border-line py-3 text-lg">
              Résumé
            </a>
            <ThemeButton className="py-3 text-left text-lg" />
          </nav>
        )}
      </header>
    </>
  );
}
