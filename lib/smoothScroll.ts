import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenisInstance: Lenis | null = null;

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  let snapping = false;
  let gestureUsed = false;
  let lastWheel = 0;

  // One turn of the wheel moves a whole section when the section fits on one screen,
  // so the hero leads straight to the full doors. Long sections still scroll normally.
  function snapTarget(deltaY: number) {
    if (Math.abs(deltaY) < 2) return null;
    const y = lenis.targetScroll;
    const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
    const fits = (el: HTMLElement) => el.offsetHeight <= window.innerHeight + 24;
    // The last section starting at or above this point. Contact tucks up under the newsletter, so ranges overlap.
    const i = sections.findLastIndex((s) => s.offsetTop <= y + 4);
    if (i < 0) return null;
    const current = sections[i];
    if (Math.abs(y - current.offsetTop) > 6) return null;
    if (deltaY > 0 && fits(current) && sections[i + 1]) return sections[i + 1].offsetTop;
    if (deltaY < 0 && i > 0 && fits(sections[i - 1])) return sections[i - 1].offsetTop;
    return null;
  }

  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    virtualScroll: ({ deltaY, event }) => {
      if (!event.type.includes('wheel') || event.ctrlKey) return true;
      // One snap per gesture. A trackpad flick keeps sending wheel events (momentum) for a while,
      // so the gesture only ends after a short pause with no wheel input.
      const now = performance.now();
      if (now - lastWheel > 180) gestureUsed = false;
      lastWheel = now;
      if (snapping || gestureUsed) {
        event.preventDefault();
        return false;
      }
      const to = snapTarget(deltaY);
      if (to === null) return true;
      event.preventDefault();
      snapping = true;
      gestureUsed = true;
      lenis.scrollTo(to, {
        duration: 0.9,
        lock: true,
        onComplete: () => (snapping = false),
      });
      return false;
    },
  });
  lenisInstance = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  function raf(time: number) {
    lenis.raf(time * 1000);
  }
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    lenisInstance = null;
  };
}

export function scrollToHash(hash: string) {
  const target = document.querySelector(hash);
  if (!target) return;
  if (lenisInstance) {
    // Contact is sized to fill one screen from its own top edge, so land exactly there.
    if (hash === '#contact') lenisInstance.scrollTo((target as HTMLElement).offsetTop);
    else lenisInstance.scrollTo(target as HTMLElement, { offset: -96 });
  } else {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
}

export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0);
  else window.scrollTo({ top: 0 });
}
