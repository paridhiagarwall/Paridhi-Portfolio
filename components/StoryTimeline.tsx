'use client';

import { useEffect, useRef, useState } from 'react';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import Highlight from './Highlight';

// One per job, in order.
const GLOWS = ['var(--glow-a)', 'var(--glow-b)', 'var(--glow-c)'];
// The years each job covers, newest first, so the counter rolls back through every year as you read.
// A year shared with the next job down is left to that job, so no year shows twice.
const ENDS = experience.map((job) =>
  /present/i.test(job.dates) ? new Date().getFullYear() : Number(job.dates.match(/\d{4}/g)!.at(-1)),
);
const SPANS = experience.map((job, i) => {
  const start = Number(job.dates.match(/\d{4}/)![0]);
  const next = ENDS[i + 1];
  return { end: ENDS[i], start: next === undefined ? start : Math.max(start, Math.min(next + 1, ENDS[i])) };
});

// Each job, then education, gets one step of scrolling on desktop.
const STEPS = experience.length + 1;

// Radius, tick length, and gap between ticks for each ring of the clock face.
const DIAL = [
  [192, 12, 49.27],
  [150, 7, 14.71],
  [112, 9, 28.32],
  [76, 5, 8.95],
  [44, 4, 5.91],
];

function RollingYear({ year }: { year: string }) {
  return (
    <span
      className="flex overflow-hidden text-7xl leading-none lg:text-[10.5rem] font-bold tracking-tighter tabular-nums"
      aria-hidden
    >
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
  const [year, setYear] = useState(SPANS[0].end);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const activeRef = useRef(0);

  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)');
    const observer = new IntersectionObserver(
      (entries) => {
        if (wide.matches) return;
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(rows.current.indexOf(entry.target as HTMLLIElement));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    rows.current.forEach((el) => el && observer.observe(el));

    // How far the reader is picks the job, and the year within it. On desktop the section stays pinned
    // to one screen and the jobs swap in place; on phones the jobs scroll past as a list.
    function onScroll() {
      let step: number;
      let through: number;
      if (wide.matches) {
        const box = section.current!.getBoundingClientRect();
        const progress = Math.min(Math.max(-box.top / Math.max(box.height - innerHeight, 1), 0), 0.9999);
        const at = progress * STEPS;
        step = Math.floor(at);
        through = at - step;
        setActive(step);
      } else {
        step = activeRef.current;
        const row = rows.current[step];
        if (!row) return;
        const { top, height } = row.getBoundingClientRect();
        through = Math.min(Math.max((innerHeight / 2 - top) / height, 0), 1);
      }
      const span = SPANS[Math.min(step, SPANS.length - 1)];
      if (step >= SPANS.length) return setYear(span.start);
      const count = span.end - span.start;
      setYear(span.end - Math.min(count, Math.floor(through * (count + 1))));
    }
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      observer.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const job = experience[Math.min(active, experience.length - 1)];

  return (
    <section
      ref={section}
      id="experience"
      className="story relative overflow-clip bg-surface px-6 py-20 transition-colors duration-400 md:px-10 md:py-28 lg:h-[310svh] lg:overflow-visible lg:p-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden lg:px-10 lg:pt-16">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(var(--line)_1px,transparent_1.5px)] bg-[size:26px_26px]"
        />
        {GLOWS.map((glow, i) => (
          <div
            key={glow}
            aria-hidden
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: i === active ? 1 : 0,
              backgroundImage: `radial-gradient(44rem 40rem at 15% 45%, color-mix(in srgb, ${glow} 55%, transparent), transparent)`,
            }}
          />
        ))}
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="contents lg:sticky lg:top-32 lg:block lg:self-start">
            <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">Let&rsquo;s rewind.</h2>
            <div className="sticky top-16 z-10 -mx-6 overflow-hidden border-b border-line bg-surface px-6 py-4 transition-colors duration-400 md:-mx-10 md:px-10 lg:relative lg:top-auto lg:mx-0 lg:mt-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0">
              <svg
                viewBox="0 0 400 400"
                aria-hidden
                className="absolute -top-8 -right-16 w-60 lg:-top-28 lg:right-auto lg:-left-10 lg:w-[32rem] text-ink opacity-30"
              >
                {DIAL.map(([r, width, gap], i) => (
                  <g
                    key={r}
                    fill="none"
                    stroke="currentColor"
                    className={`story-ring ${i % 2 ? 'story-ring-back' : ''}`}
                  >
                    <circle cx="200" cy="200" r={r} strokeWidth="0.6" opacity="0.6" />
                    <circle cx="200" cy="200" r={r} strokeWidth={width} strokeDasharray={`1 ${gap}`} />
                  </g>
                ))}
              </svg>
              <RollingYear year={String(year)} />
              <p className="mt-2 font-medium lg:mt-4 lg:text-lg">
                {active < experience.length ? job.dates.replace('—', 'to') : 'Education'}
              </p>
              <div className="mt-2 flex items-center gap-4 text-sm lg:mt-4 text-soft">
                <span className="tabular-nums">
                  {Math.min(active, experience.length - 1) + 1} of {experience.length}
                </span>
                <span className="h-0.5 w-40 bg-line">
                  <span
                    className="block h-full origin-left bg-ink transition-transform duration-700"
                    style={{ transform: `scaleX(${Math.min(active + 1, experience.length) / experience.length})` }}
                  />
                </span>
              </div>
            </div>
          </div>

          <ol className="relative lg:h-[min(36rem,72svh)]">
            <li aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-0.5 bg-line">
              <span className="story-line absolute inset-0 origin-top bg-ink" />
              <span className="sticky top-1/2 -ml-[7px] block h-4 w-4 rounded-full bg-ink shadow-[0_0_0_7px_color-mix(in_srgb,var(--ink)_14%,transparent)]" />
            </li>
            {experience.map((job, i) => (
              <li
                key={job.company}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className={`pb-16 pl-8 transition-[opacity,translate] duration-500 lg:absolute lg:inset-x-0 lg:top-0 lg:pb-0 lg:pl-10 ${
                  i === active
                    ? ''
                    : 'opacity-45 lg:pointer-events-none lg:translate-y-6 lg:opacity-0'
                }`}
              >
                <p className="text-sm text-soft">{job.dates.replace('—', 'to')}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{job.role}</h3>
                <p className="mt-1 font-medium">
                  {job.company}, {job.location}
                </p>
                <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-ink">
                  {job.points.map((point) => (
                    <li key={point}>
                      <Highlight text={point} />
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex gap-3 rounded-2xl border border-line bg-paper/60 p-4 text-sm">
                  <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-ink">
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"
                    />
                  </svg>
                  <span>
                    <span className="font-semibold">
                      {job.award.title}, {job.award.year}
                    </span>
                    <span className="block text-soft">{job.award.note}</span>
                  </span>
                </p>
              </li>
            ))}
            <li
              className={`pl-8 transition-[opacity,translate] duration-500 lg:absolute lg:inset-x-0 lg:top-0 lg:pl-10 ${
                active === experience.length
                  ? ''
                  : 'lg:pointer-events-none lg:translate-y-6 lg:opacity-0'
              }`}
            >
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Education</h3>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={e.credential}>
                    <span className="font-medium">{e.credential}</span>
                    <span className="block text-soft">
                      {e.institution}, {e.date}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
