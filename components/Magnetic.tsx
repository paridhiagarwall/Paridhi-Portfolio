'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { gsap } from '@/lib/gsap';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const quick = useRef<{ x: ReturnType<typeof gsap.quickTo>; y: ReturnType<typeof gsap.quickTo> } | null>(null);

  function ensureQuick() {
    if (!quick.current && ref.current) {
      quick.current = {
        x: gsap.quickTo(ref.current, 'x', { duration: 0.5, ease: 'power3.out' }),
        y: gsap.quickTo(ref.current, 'y', { duration: 0.5, ease: 'power3.out' }),
      };
    }
    return quick.current;
  }

  function handleMove(e: MouseEvent<HTMLSpanElement>) {
    if (reduced()) return;
    const el = ref.current;
    const q = ensureQuick();
    if (!el || !q) return;
    const rect = el.getBoundingClientRect();
    q.x((e.clientX - rect.left - rect.width / 2) * strength);
    q.y((e.clientY - rect.top - rect.height / 2) * strength);
  }

  function handleLeave() {
    quick.current?.x(0);
    quick.current?.y(0);
  }

  return (
    <span className="inline-block will-change-transform" ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </span>
  );
}
