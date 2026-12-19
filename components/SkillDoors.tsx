'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type MouseEvent } from 'react';
import { capabilities } from '@/content/skills';

const WALK_MS = 1050;

export default function SkillDoors() {
  const router = useRouter();
  const [walk, setWalk] = useState<{ id: string; x: number; y: number } | null>(null);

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
    <section id="skills" className="bg-wall pt-20 transition-colors duration-400 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10 xl:px-0">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Pick a door.</h2>
        <p className="mt-4 text-lg text-soft">Five things I do. Open one to see the work behind it.</p>
      </div>

      <div className="snap-x scroll-px-6 overflow-x-auto">
        <ul className="mx-auto flex w-max gap-6 px-6 pt-12 md:px-10 lg:w-full lg:max-w-6xl lg:justify-between xl:px-0">
          {capabilities.map((c) => (
            <li key={c.id} className="snap-start">
              <Link
                href={`/skills/${c.id}`}
                data-open={walk?.id === c.id}
                onClick={(e) => enter(e, c.id)}
                className="flex w-36 flex-col lg:w-44"
              >
                <span className="mb-3 flex h-12 items-end justify-center text-center leading-tight font-semibold">
                  {c.title}
                </span>
                <span
                  className="relative block h-64 border-x-[9px] border-t-[9px] border-[#f7f4ef] shadow-[0_0_0_1px_rgb(0_0_0/.12)] lg:h-80"
                  style={{
                    perspective: '900px',
                    background: 'radial-gradient(80% 60% at 50% 70%, #fff3d2, #eebf76 60%, #a8713a)',
                  }}
                >
                  <span
                    className="door-leaf absolute inset-0 flex flex-col gap-3 p-4"
                    style={{
                      backgroundColor: c.paint,
                      backgroundImage:
                        'linear-gradient(100deg, rgb(255 255 255 / .14), transparent 45%, rgb(0 0 0 / .22))',
                    }}
                  >
                    <span className="flex-[3] border border-black/25 shadow-[inset_2px_2px_5px_rgb(0_0_0/.35),1px_1px_0_rgb(255_255_255/.14)]" />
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
