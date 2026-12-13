'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { experience } from '@/content/experience';

export default function ProfessionalTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((el) => {
        const marker = el.querySelector('.timeline-marker');
        const content = el.querySelector('.timeline-content');
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
          .fromTo(marker, { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' })
          .fromTo(content, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
      });
      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" data-narrate="experience" ref={rootRef} className="border-t border-ivory/10 bg-obsidian px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">
          Experience is cumulative. So is perspective.
        </h2>

        <div className="mt-16 flex flex-col gap-12">
          {experience.map((job) => (
            <div key={job.company} className="timeline-row flex gap-6">
              <div className="timeline-marker mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-champagne" />
              <div className="timeline-content">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-grotesk text-xl font-semibold text-ivory">{job.role}</h3>
                  <span className="font-mono text-xs text-champagne">{job.dates}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {job.company}, {job.location}
                </p>
                <ul className="mt-4 flex flex-col gap-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-chrome">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ivory/30" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
