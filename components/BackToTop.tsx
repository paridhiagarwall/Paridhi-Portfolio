'use client';

import { scrollToTop } from '@/lib/smoothScroll';

export default function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className="to-top fixed right-5 bottom-5 z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-ink text-paper shadow-lg md:flex"
    >
      <svg aria-hidden viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className="h-full w-full">
        <path d="M24 31V17m-6 6 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="20" pathLength="1" strokeDasharray="1" transform="rotate(-90 24 24)" className="to-top-ring" />
      </svg>
    </button>
  );
}
