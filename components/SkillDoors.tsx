'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import Door from './Door';
import { workItems } from './Work';
import { capabilities } from '@/content/skills';

// Five skill doors, then a sixth that opens onto the things I built.
const DOORS = [
  ...capabilities.map((c) => ({
    id: c.id,
    href: `/skills/${c.id}`,
    title: c.title,
    paint: c.paint,
    notes: c.evidence.map((e) => e.title),
  })),
  {
    id: 'work',
    href: '/work',
    title: 'Things I Built',
    paint: '#2c5f63',
    notes: workItems.map((w) => `${w.name}, ${w.tags.includes('Mockup') ? 'design mockup' : 'live product'}`),
  },
];
type DoorEntry = (typeof DOORS)[number];

// Key turn, door swing, then walk-through. Keep in step with the unlock timings in globals.css.
const WALK_MS = 1550;
const stepButton =
  'min-h-11 w-24 rounded-full border border-ink/25 font-medium transition-opacity disabled:opacity-35';

function Notes({ door }: { door: DoorEntry }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {door.notes.map((note) => (
        <li key={note} className="flex items-center gap-3">
          <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0">
            <circle cx="10" cy="10" r="10" fill={door.paint} />
            <path d="m6 10.3 2.7 2.7L14 7.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {note}
        </li>
      ))}
    </ul>
  );
}

export default function SkillDoors() {
  const router = useRouter();
  const [walk, setWalk] = useState<{ id: string; x: number; y: number } | null>(null);

  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const doorStep = () => {
    // Direct children only: each door's notes list has its own <li> items.
    const [first, second] = track.current!.querySelectorAll<HTMLElement>(':scope > ul > li');
    return second.offsetLeft - first.offsetLeft;
  };

  const trackDoor = () => {
    const index = Math.round(track.current!.scrollLeft / doorStep());
    setCurrent(Math.max(0, Math.min(index, DOORS.length - 1)));
  };

  const goTo = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current!.scrollTo({ left: index * doorStep(), behavior: reduced ? 'auto' : 'smooth' });
  };

  // Keeps the "Click to enter" label on the mouse.
  function follow(e: PointerEvent<HTMLAnchorElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  }

  function enter(e: MouseEvent<HTMLAnchorElement>, id: string, href: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    if (walk) return;
    const box = e.currentTarget.getBoundingClientRect();
    setWalk({ id, x: box.left + box.width * 0.6, y: box.top + box.height * 0.6 });
    setTimeout(() => router.push(href), WALK_MS);
  }

  return (
    <section id="skills" className="bg-wall pt-14 transition-colors duration-400 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10 xl:px-0">
        <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">What I bring to a team.</h2>
        <p className="mt-4 text-lg text-soft">Five skills and the things I built. Open a door to see the work behind each one.</p>
      </div>

      <div
        ref={track}
        onScroll={trackDoor}
        className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:snap-none [&::-webkit-scrollbar]:hidden"
      >
        <ul className="doors mx-auto flex w-max gap-5 px-[calc(50vw-6rem)] pt-8 lg:w-full lg:max-w-6xl lg:justify-between lg:gap-4 lg:px-10 lg:pt-12 xl:px-0">
          {DOORS.map((c, i) => (
            <li key={c.id} className="relative snap-center">
              <Link
                href={c.href}
                data-door
                data-open={walk?.id === c.id}
                onClick={(e) => enter(e, c.id, c.href)}
                onPointerMove={follow}
                className="relative flex w-48 flex-col lg:w-36 xl:w-40"
              >
                <Door title={c.title} paint={c.paint} />
                <span aria-hidden className="door-hint">
                  Click to enter
                </span>
              </Link>
              <div
                aria-hidden
                className={`door-notes ${i < 2 ? 'left-[calc(100%+3rem)]' : 'right-[calc(100%+3rem)]'}`}
              >
                <p className="text-3xl font-semibold tracking-tight">{c.title}</p>
                <Notes door={c} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative h-5 border-t border-black/20 bg-trim shadow-[inset_0_5px_0_-4px_rgb(0_0_0/.25),0_8px_18px_rgb(0_0_0/.2)]" />

      <div className="flex items-center justify-between px-6 py-4 md:px-10 lg:hidden">
        <button type="button" disabled={current === 0} onClick={() => goTo(current - 1)} className={stepButton}>
          Previous
        </button>
        <div>
          <p className="sr-only" aria-live="polite">
            Door {current + 1} of {DOORS.length}
          </p>
          <div aria-hidden className="flex gap-2">
            {DOORS.map((c, i) => (
              <span
                key={c.id}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          disabled={current === DOORS.length - 1}
          onClick={() => goTo(current + 1)}
          className={stepButton}
        >
          Next
        </button>
      </div>

      <div className="px-6 pt-2 pb-10 md:px-10 lg:hidden">
        <Notes door={DOORS[current]} />
      </div>

      {walk && (
        <div
          aria-hidden
          className="walk-through fixed inset-0 z-[70] bg-paper"
          style={{ '--x': `${walk.x}px`, '--y': `${walk.y}px` } as React.CSSProperties}
        />
      )}
    </section>
  );
}
