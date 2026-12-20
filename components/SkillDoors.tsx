'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState, type MouseEvent } from 'react';
import { capabilities } from '@/content/skills';

const WALK_MS = 1050;
const stepButton =
  'min-h-11 w-24 rounded-full border border-ink/25 font-medium transition-opacity disabled:opacity-35';

export default function SkillDoors() {
  const router = useRouter();
  const [walk, setWalk] = useState<{ id: string; x: number; y: number } | null>(null);

  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const doorStep = () => {
    const [first, second] = track.current!.querySelectorAll('li');
    return second.offsetLeft - first.offsetLeft;
  };

  const trackDoor = () => {
    const index = Math.round(track.current!.scrollLeft / doorStep());
    setCurrent(Math.max(0, Math.min(index, capabilities.length - 1)));
  };

  const goTo = (index: number) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current!.scrollTo({ left: index * doorStep(), behavior: reduced ? 'auto' : 'smooth' });
  };

  function enter(e: MouseEvent<HTMLAnchorElement>, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    if (walk) return;
    const box = e.currentTarget.getBoundingClientRect();
    setWalk({ id, x: box.left + box.width * 0.6, y: box.top + box.height * 0.6 });
    setTimeout(() => router.push(`/skills/${id}`), WALK_MS);
  }

  return (
    <section id="skills" className="bg-wall pt-14 transition-colors duration-400 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10 xl:px-0">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Pick a door.</h2>
        <p className="mt-4 text-lg text-soft">Five things I do. Open one to see the work behind it.</p>
      </div>

      <div
        ref={track}
        onScroll={trackDoor}
        className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:snap-none [&::-webkit-scrollbar]:hidden"
      >
        <ul className="mx-auto flex w-max gap-5 px-[calc(50vw-6rem)] pt-8 lg:w-full lg:max-w-6xl lg:justify-between lg:gap-6 lg:px-10 lg:pt-12 xl:px-0">
          {capabilities.map((c) => (
            <li key={c.id} className="snap-center">
              <Link
                href={`/skills/${c.id}`}
                data-open={walk?.id === c.id}
                onClick={(e) => enter(e, c.id)}
                className="flex w-48 flex-col lg:w-44"
              >
                <span
                  className="relative block h-80 rounded-t-full border-x-[9px] border-t-[9px] border-[#f7f4ef] shadow-[0_0_0_1px_rgb(0_0_0/.12)] lg:h-80"
                  style={{
                    perspective: '900px',
                    background: 'radial-gradient(80% 60% at 50% 70%, #fff3d2, #eebf76 60%, #a8713a)',
                  }}
                >
                  <span
                    className="door-leaf absolute inset-0 flex rounded-t-full flex-col gap-3 p-4"
                    style={{
                      backgroundColor: c.paint,
                      backgroundImage:
                        'linear-gradient(100deg, rgb(255 255 255 / .14), transparent 45%, rgb(0 0 0 / .22))',
                    }}
                  >
                    <span className="flex flex-[3] items-center justify-center rounded-t-full border border-black/25 px-1 pt-6 text-center text-xl leading-tight font-semibold text-white shadow-[inset_2px_2px_5px_rgb(0_0_0/.35),1px_1px_0_rgb(255_255_255/.14)] [text-shadow:0_1px_3px_rgb(0_0_0/.45)] lg:text-lg">
                      {c.title}
                    </span>
                    <span className="flex-[2] border border-black/25 shadow-[inset_2px_2px_5px_rgb(0_0_0/.35),1px_1px_0_rgb(255_255_255/.14)]" />
                    <span className="absolute top-[56%] right-1 h-4 w-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe9b0,#b58a45_55%,#6d4d1d)] shadow-md" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-2.5 bg-[#f7f4ef]" />

      <div className="flex items-center justify-between px-6 py-4 md:px-10 lg:hidden">
        <button type="button" disabled={current === 0} onClick={() => goTo(current - 1)} className={stepButton}>
          Previous
        </button>
        <div>
          <p className="sr-only" aria-live="polite">
            Door {current + 1} of {capabilities.length}
          </p>
          <div aria-hidden className="flex gap-2">
            {capabilities.map((c, i) => (
              <span
                key={c.id}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          disabled={current === capabilities.length - 1}
          onClick={() => goTo(current + 1)}
          className={stepButton}
        >
          Next
        </button>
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
