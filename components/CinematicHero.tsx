'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import Magnetic from './Magnetic';
import WebGLFallback from './WebGLFallback';
import DecisionFold from './DecisionFold';
import { facts } from '@/content/education';

export default function CinematicHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-scene-layer', { scale: 1.04, opacity: 0, duration: 0.4 })
        .from('.hero-eyebrow', { opacity: 0, y: 10, duration: 0.5 }, 0.15)
        .from('.hero-headline-line', { yPercent: 110, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.15)
        .from('.hero-nav-label', { opacity: 0, duration: 0.4 }, 0.3)
        .from('.hero-foot', { opacity: 0, y: 12, duration: 0.5, stagger: 0.06 }, 0.5);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero-scene relative flex h-screen min-h-[720px] w-full items-center overflow-hidden bg-obsidian">
      {/* Sculpture layer — behind the portrait */}
      <div className="hero-scene-layer absolute inset-0">
        <WebGLFallback
          fallback={
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 60% 40%, rgba(198,164,119,0.12), transparent 60%), #050505',
              }}
            />
          }
        >
          <DecisionFold />
        </WebGLFallback>
      </div>

      {/* Portrait layer */}
      <div className="hero-scene-layer pointer-events-none absolute inset-y-0 right-0 flex w-full items-end justify-center md:w-[52%] md:justify-end">
        <div
          className="relative h-[78%] w-[82%] md:h-[88%] md:w-[72%]"
          style={{
            maskImage:
              'radial-gradient(ellipse 60% 75% at 50% 42%, black 55%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 60% 75% at 50% 42%, black 55%, transparent 88%)',
          }}
        >
          <Image
            src="/images/paridhi-portrait.png"
            alt="Paridhi Agarwal"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 80vw"
            className="object-cover object-top grayscale-[15%]"
          />
        </div>
      </div>

      {/* Top row */}
      <div className="hero-nav-label absolute top-24 left-1/2 -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-muted md:top-28">
        Product Strategy / AI / Innovation
      </div>

      {/* Headline */}
      <div className="relative z-10 flex w-full flex-col gap-2 px-6 md:px-10">
        <p className="hero-eyebrow font-mono text-xs uppercase tracking-[0.3em] text-champagne">Beyond the obvious</p>
        <h1 className="max-w-3xl">
          <span className="hero-headline-line block overflow-hidden">
            <span className="block font-grotesk text-[13vw] font-bold leading-[0.95] text-ivory md:text-[6.5vw]">
              Beyond the obvious.
            </span>
          </span>
          <span className="hero-headline-line mt-1 block overflow-hidden">
            <span className="block font-serif text-[11vw] italic leading-[1] text-chrome md:text-[5.2vw]">
              Into what&rsquo;s possible.
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom row */}
      <div className="absolute inset-x-0 bottom-10 z-10 flex flex-col gap-6 px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="hero-foot max-w-sm">
            <p className="font-grotesk text-sm font-semibold uppercase tracking-wide text-ivory">Paridhi Agarwal</p>
            <p className="mt-1 font-mono text-xs leading-relaxed text-muted">
              Product management professional connecting technology, strategy and human needs to build meaningful
              products.
            </p>
          </div>

          <div className="hero-foot flex flex-col items-start gap-3 md:items-end">
            <Magnetic>
              <a
                href="#work"
                data-cursor="Explore"
                className="font-mono text-xs uppercase tracking-[0.2em] text-ivory underline decoration-champagne/60 underline-offset-4"
              >
                Explore My Work
              </a>
            </Magnetic>
            <div className="flex gap-4 font-mono text-[11px] uppercase tracking-wider text-muted">
              <a href={facts.linkedin} target="_blank" rel="noopener" data-cursor="External Link" className="hover:text-champagne">
                LinkedIn
              </a>
              <a href={facts.github} target="_blank" rel="noopener" data-cursor="External Link" className="hover:text-champagne">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="hero-foot flex justify-center">
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-ivory/30 p-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-champagne" />
          </span>
        </div>
      </div>
    </section>
  );
}
