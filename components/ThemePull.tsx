'use client';

import { useEffect, useRef, type PointerEvent } from 'react';

const PULL = 28;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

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

/** A cord with a wooden handle. Drag it anywhere and it swings back, or click to give it a tug. */
export default function ThemePull({ className = '', length = 200 }: { className?: string; length?: number }) {
  const knob = useRef<HTMLButtonElement>(null);
  const cord = useRef<SVGGElement>(null);
  const state = useRef({ x: 0, y: length, vx: 0, vy: 0, held: false, startX: 0, startY: 0, travel: 0, frame: 0 });

  useEffect(() => {
    const s = state.current;
    return () => cancelAnimationFrame(s.frame);
  }, []);

  function draw() {
    const { x, y, vx } = state.current;
    const path = `M20 0Q${20 + x / 2 - vx * 0.03} ${y * 0.55} ${20 + x} ${y}`;
    cord.current?.querySelectorAll('path').forEach((p) => p.setAttribute('d', path));
    if (knob.current) knob.current.style.transform = `translate(${x}px, ${y}px) rotate(${-Math.atan2(x, y)}rad)`;
  }

  function swing() {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(s, { x: 0, y: length, vx: 0, vy: 0 });
      draw();
      return;
    }
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.03);
      last = now;
      s.vx += (-70 * s.x - 2.6 * s.vx) * dt;
      s.vy += (-420 * (s.y - length) - 14 * s.vy) * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const still = Math.abs(s.x) + Math.abs(s.y - length) < 0.3 && Math.abs(s.vx) + Math.abs(s.vy) < 3;
      if (still) Object.assign(s, { x: 0, y: length, vx: 0, vy: 0 });
      draw();
      if (!still) s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  }

  function grab(e: PointerEvent<HTMLButtonElement>) {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(s, { held: true, startX: e.clientX - s.x, startY: e.clientY - s.y, travel: 0, vx: 0, vy: 0 });
  }

  function drag(e: PointerEvent<HTMLButtonElement>) {
    const s = state.current;
    if (!s.held) return;
    s.x = clamp(e.clientX - s.startX, -180, 180);
    s.y = clamp(e.clientY - s.startY, length * 0.7, length + 130);
    s.travel = Math.max(s.travel, Math.hypot(s.x, s.y - length));
    draw();
  }

  function release() {
    const s = state.current;
    if (!s.held) return;
    s.held = false;
    swing();
  }

  // Runs after release, and also for Enter and Space, which have no drag.
  function pull() {
    const s = state.current;
    const dragged = s.travel > 6;
    if (!dragged) {
      Object.assign(s, { vx: 90, vy: 420 });
      swing();
    }
    if (!dragged || s.travel > PULL) toggleTheme();
    s.travel = 0;
  }

  return (
    <div className={`pointer-events-none w-10 ${className}`}>
      <svg aria-hidden width="40" height={length} className="absolute top-0 left-0 overflow-visible drop-shadow-[6px_8px_5px_rgb(0_0_0/.3)]">
        <g ref={cord} fill="none">
          <path d={`M20 0V${length}`} stroke="#8f7a55" strokeWidth="4.5" />
          <path d={`M20 0V${length}`} stroke="#e6d7b5" strokeWidth="3.5" strokeDasharray="3.5 1.5" />
        </g>
      </svg>
      <button
        ref={knob}
        type="button"
        aria-label="Switch light or dark"
        title="Pull for light or dark"
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={pull}
        className="cord-knob pointer-events-auto absolute top-0 left-0 flex w-10 origin-top touch-none flex-col items-center pb-2 drop-shadow-[7px_9px_6px_rgb(0_0_0/.35)]"
        style={{ transform: `translate(0px, ${length}px)` }}
      >
        <span className="h-2.5 w-2.5 rounded-sm bg-[linear-gradient(90deg,#8a6a35,#f0d48f_45%,#7c5c28)]" />
        <span className="-mt-px h-10 w-6 rounded-[50%_50%_48%_48%/72%_72%_30%_30%] bg-[radial-gradient(60%_40%_at_32%_42%,#e2a877,transparent),linear-gradient(95deg,#a0623a,#8a4f2b_45%,#4f2a14)]" />
      </button>
    </div>
  );
}
