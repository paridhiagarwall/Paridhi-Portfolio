import type { ReactNode } from 'react';
import DotGlobe from './DotGlobe';

// The ways I can work, as icons so they read at a glance.
const WORK_MODES: { label: string; icon: ReactNode }[] = [
  {
    label: 'Onsite',
    icon: <path d="M4 21V5l8-2v18M12 21h8V9l-8-2M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01M2 21h20" />,
  },
  {
    label: 'Hybrid',
    icon: <path d="M3 11.5 9 7l6 4.5V20H3v-8.5ZM7 20v-4h4v4M15 13h6v7h-6M17 17h2" />,
  },
  { label: 'Remote', icon: <path d="M4 6h16v10H4zM2 19h20M10 16v3M14 16v3" /> },
  {
    label: 'Relocate',
    icon: <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM9.5 9.5 12 7l2.5 2.5M12 7v6" />,
  },
];
import { journeyPoints, relocationPreference, relocationNote, remoteNote } from '@/content/journey';

export default function LocationGlobe() {
  return (
    <section id="journey" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">
            Where I&rsquo;ve been. Where I&rsquo;d go next.
          </h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {journeyPoints.map((p) => (
              <div key={p.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-soft">{p.label}</dt>
                <dd>
                  <span className="font-semibold">{p.place}</span>
                  <span className="block text-sm text-soft">{p.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 font-semibold">Preferred cities</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {relocationPreference.map((city) => (
              <li key={city} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {city}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-semibold">Open to anywhere, in any setup</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {WORK_MODES.map((mode) => (
              <li
                key={mode.label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-line px-3 py-4 text-center text-sm font-medium"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {mode.icon}
                </svg>
                {mode.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-soft">
            {relocationNote} {remoteNote}
          </p>
        </div>

        <div>
          <DotGlobe />
          <ul className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-soft">
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full border-[3px] border-ink bg-[#a8622f]" />
              Where I&rsquo;ve been
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full border-[1.5px] border-ink" />
              Preferred cities
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="w-5 border-t-2 border-dashed border-[#a8622f]" />
              Open to anywhere
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
