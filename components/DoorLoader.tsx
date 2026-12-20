'use client';

import { useEffect } from 'react';
import Door from './Door';

const LOADER_MS = 1900;

const finish = () => {
  document.documentElement.dataset.intro = 'off';
};

// Plays once per visit. The script in layout.tsx hides it before first paint on later loads,
// and the animation ends hidden on its own, so the page never depends on this script running.
export default function DoorLoader() {
  useEffect(() => {
    const timer = setTimeout(finish, LOADER_MS);
    return () => {
      clearTimeout(timer);
      finish();
    };
  }, []);

  return (
    <div
      aria-hidden
      onClick={finish}
      className="door-loader fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-wall"
    >
      <div data-open="true" className="door-loader-door w-48">
        <Door title="Paridhi Agarwal" paint="#24405c" />
      </div>
    </div>
  );
}
