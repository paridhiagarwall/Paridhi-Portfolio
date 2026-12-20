import DotGlobe from './DotGlobe';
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

          <h3 className="mt-8 font-semibold">Open to relocate</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {relocationPreference.map((city) => (
              <li key={city} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-soft">
            {relocationNote} {remoteNote}
          </p>
        </div>

        <DotGlobe />
      </div>
    </section>
  );
}
