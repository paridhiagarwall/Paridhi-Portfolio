'use client';

import { useState } from 'react';

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {}
}

export function ThemeButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={toggleTheme} className={className}>
      Light / dark
    </button>
  );
}

export default function ThemePull({ className = '', ropeClassName = 'h-48' }: { className?: string; ropeClassName?: string }) {
  const [pulls, setPulls] = useState(0);

  return (
    <button
      type="button"
      aria-label="Switch light or dark"
      title="Pull for light or dark"
      onClick={() => {
        setPulls((n) => n + 1);
        toggleTheme();
      }}
      className={`w-10 cursor-pointer justify-center ${className}`}
    >
      <span key={pulls} className={`flex flex-col items-center ${pulls ? 'cord-pulled' : ''}`}>
        <span
          className={`w-[3px] rounded-full ${ropeClassName}`}
          style={{ background: 'repeating-linear-gradient(160deg, #c9b48d 0 3px, #8f7a55 3px 5px)' }}
        />
        <span className="h-2 w-3 rounded-sm bg-[#8a6a35]" />
        <span
          className="h-9 w-9 rounded-full border-[6px] border-[#b58a45]"
          style={{ boxShadow: '0 6px 10px rgb(0 0 0 / .25), inset 0 2px 3px rgb(0 0 0 / .35)' }}
        />
      </span>
    </button>
  );
}
