'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';

const REM = 16;

export default function StackCard({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A card taller than the screen sticks by its bottom edge, so nothing in it gets covered unread.
    const place = () => {
      const top = (5.25 + index * 0.75) * REM;
      el.style.top = `${Math.min(top, window.innerHeight - el.offsetHeight - REM)}px`;
    };
    const resize = new ResizeObserver(place);
    resize.observe(el);
    window.addEventListener('resize', place);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [index]);

  // A card sinks back a little while the next one slides over it.
  useEffect(() => {
    const el = ref.current;
    const next = el?.nextElementSibling;
    if (!el || !next || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tween = gsap.to(el, {
      scale: 0.94,
      transformOrigin: '50% 0%',
      ease: 'none',
      scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 15%', scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <article
      ref={ref}
      className="sticky top-21 grid items-center gap-7 rounded-3xl border border-line bg-surface p-5 shadow-[0_-12px_40px_rgb(0_0_0/.08)] transition-colors duration-400 md:gap-10 md:p-12 lg:min-h-[30rem] lg:grid-cols-2"
    >
      {children}
    </article>
  );
}
