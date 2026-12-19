'use client';

import { useEffect, useRef, useState } from 'react';
import { experience } from '@/content/experience';

const YEARS = experience.map((job) => job.dates.match(/\d{4}/)![0]);

function RollingYear({ year }: { year: string }) {
  return (
    <span className="flex overflow-hidden text-7xl leading-none lg:text-[10.5rem] font-bold tracking-tighter tabular-nums" aria-hidden>
      {[...year].map((digit, i) => (
        <span key={i} className="h-[1em] overflow-hidden">
          <span
            className="block transition-transform duration-700 ease-out"
            style={{ transform: `translateY(-${Number(digit)}em)` }}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="block h-[1em]">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function StoryTimeline() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(rows.current.indexOf(entry.target as HTMLLIElement));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    rows.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="bg-surface px-6 py-20 transition-colors duration-400 md:px-10 md:py-28"
      style={{
        backgroundImage:
          'radial-gradient(38rem 30rem at 0% 12%, color-mix(in srgb, var(--glow-a) 55%, transparent), transparent), radial-gradient(40rem 34rem at 100% 88%, color-mix(in srgb, var(--glow-b) 60%, transparent), transparent)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-16">
        <div className="contents lg:sticky lg:top-32 lg:block lg:self-start">
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Let&rsquo;s rewind.</h2>
          <div className="sticky top-16 z-10 -mx-6 overflow-hidden border-b border-line bg-surface px-6 py-4 transition-colors duration-400 md:-mx-10 md:px-10 lg:relative lg:top-auto lg:mx-0 lg:mt-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0">
            <svg
              viewBox="0 0 400 400"
              aria-hidden
              className="absolute -top-8 -right-16 w-60 lg:-top-28 lg:right-auto lg:-left-10 lg:w-[30rem] text-ink opacity-25 transition-transform duration-1000 ease-out"
              style={{ transform: `rotate(${active * -40}deg)` }}
            >
              <circle cx="200" cy="200" r="192" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="1 9.05" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="9" strokeDasharray="1 38.27" />
            </svg>
            <RollingYear year={YEARS[active]} />
            <p className="mt-2 font-medium lg:mt-4 lg:text-lg">{experience[active].dates.replace('—', 'to')}</p>
            <div className="mt-2 flex items-center gap-4 text-sm lg:mt-4 text-soft">
              <span className="tabular-nums">
                {active + 1} of {experience.length}
              </span>
              <span className="h-0.5 w-40 bg-line">
                <span
                  className="block h-full origin-left bg-ink transition-transform duration-700"
                  style={{ transform: `scaleX(${(active + 1) / experience.length})` }}
                />
              </span>
            </div>
          </div>
        </div>

        <ol className="border-l-2 border-line">
          {experience.map((job, i) => (
            <li
              key={job.company}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className="relative pb-16 pl-8 last:pb-0 lg:pb-28 lg:last:pb-24"
            >
              <span
                aria-hidden
                className={`absolute top-2.5 -left-[9px] h-4 w-4 rounded-full border-2 border-ink transition-colors duration-500 ${
                  i <= active ? 'bg-ink' : 'bg-surface'
                }`}
              />
              <p className="text-sm text-soft">{job.dates.replace('—', 'to')}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{job.role}</h3>
              <p className="mt-1 font-medium">
                {job.company}, {job.location}
              </p>
              <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-ink">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
