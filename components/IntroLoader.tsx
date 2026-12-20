'use client';

import { useEffect, type CSSProperties } from 'react';
import { capabilities } from '@/content/skills';

// Keep in step with the intro timings in globals.css.
const INTRO_MS = 2600;

const BARS = [
  { label: 'Paridhi Agarwal', paint: '#26221f' },
  ...capabilities.map((c) => ({ label: c.title, paint: c.paint })),
];

const finish = () => {
  document.documentElement.dataset.intro = 'off';
};

// Plays once per visit. The script in layout.tsx hides it before first paint on later loads,
// and the animation ends hidden on its own, so the page never depends on this script running.
export default function IntroLoader() {
  useEffect(() => {
    const timer = setTimeout(finish, INTRO_MS);
    return () => {
      clearTimeout(timer);
      finish();
    };
  }, []);

  return (
    <div aria-hidden onClick={finish} className="intro fixed inset-0 z-[80] overflow-hidden text-[#f2ede8]">
      <div className="intro-text flex justify-between p-6 text-sm md:px-10">
        <p className="font-semibold">Paridhi Agarwal</p>
        <p className="text-[#b0a8a1]">Product Manager</p>
      </div>

      <div className="absolute inset-x-0 top-[13vh] flex flex-col items-center">
        {BARS.map((bar, i) => (
          <div
            key={bar.label}
            className="intro-bar"
            style={{ '--i': i, '--side': i % 2 ? -1 : 1, backgroundColor: bar.paint } as CSSProperties}
          >
            {bar.label}
          </div>
        ))}
      </div>

      <div className="intro-text absolute inset-x-6 bottom-6 flex items-end justify-between gap-10 md:inset-x-10">
        <div>
          <p className="text-sm text-[#b0a8a1]">Unlocking the doors</p>
          <p className="intro-count text-7xl leading-none font-bold tracking-tight tabular-nums md:text-8xl" />
        </div>
        <div className="mb-3 h-0.5 w-28 overflow-hidden rounded-full bg-white/15 md:w-52">
          <div className="intro-progress h-full bg-[#c9993f]" />
        </div>
      </div>
    </div>
  );
}
