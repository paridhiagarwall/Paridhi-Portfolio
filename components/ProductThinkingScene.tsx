'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { productThinkingStages } from '@/content/productThinking';

export default function ProductThinkingScene() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stage-card').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            delay: (i % 5) * 0.04,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="product-thinking"
      data-narrate="product-thinking"
      ref={rootRef}
      className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">How I think about products.</h2>
        <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
          Five stages, repeated every cycle.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-5">
          {productThinkingStages.map((s, i) => (
            <div key={s.stage} className="stage-card flex flex-col gap-3 border-t border-champagne/40 pt-5">
              <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
              <h3 className="font-grotesk text-lg font-semibold text-champagne">{s.stage}</h3>
              <p className="text-sm font-medium text-ivory">{s.title}</p>
              <p className="text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
