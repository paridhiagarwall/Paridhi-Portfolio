'use client';

import { useEffect, useState } from 'react';

// Product Manager first; the rest are the sides of that job a recruiter hires for. The hero line below matches them.
const ROLES = ['Product Manager', 'AI Product Builder', 'Product Strategist', 'Roadmap Owner', 'Team Lead'];

function Page({ index, className = '' }: { index: number; className?: string }) {
  return (
    <span
      className={`absolute inset-0 flex items-center rounded-2xl bg-gradient-to-b from-[#fffefb] to-[#f3f0e8] px-5 text-[#141211] md:px-7 ${className}`}
    >
      <span className="text-[clamp(1.6rem,7.4vw,3.6rem)] font-bold tracking-tight whitespace-nowrap lg:text-[clamp(2rem,min(4.3vw,7svh),3.6rem)]">
        {ROLES[index]}
      </span>
      <span className="absolute right-4 bottom-2 text-xs text-[#6b655f] tabular-nums">
        {index + 1} / {ROLES.length}
      </span>
    </span>
  );
}

export default function FlipPad() {
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setTurn((t) => t + 1), 2800);
    return () => clearInterval(id);
  }, [paused]);

  const current = turn % ROLES.length;

  return (
    <button
      type="button"
      aria-label="Flip to the next role"
      onClick={() => setTurn((t) => t + 1)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative block h-28 w-full max-w-[36rem] -rotate-[1.5deg] cursor-pointer text-left md:h-36 lg:h-[min(9rem,17svh)]"
      style={{ perspective: '1100px' }}
    >
      <span className="absolute inset-0 translate-x-2.5 translate-y-3 rounded-2xl bg-[#141211] shadow-2xl" />
      <span className="absolute inset-0 translate-y-2 rounded-2xl bg-[#cfcac0]" />
      <span className="absolute inset-0 translate-y-1 rounded-2xl bg-[#e4e0d6]" />
      <Page index={current} />
      {turn > 0 && <Page key={turn} index={(turn - 1) % ROLES.length} className="flip-page" />}
      <span className="absolute inset-x-6 -top-3 flex justify-between" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="h-6 w-2.5 rounded-full border-2 border-[#8e8a85] bg-gradient-to-r from-white/70 to-transparent"
          />
        ))}
      </span>
    </button>
  );
}
