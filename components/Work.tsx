import Monitor from './Monitor';
import { mockups } from '@/content/mockups';
import { projects } from '@/content/projects';

const HIDDEN = ['sne-platform'];

const items = [
  ...projects
    .filter((p) => !HIDDEN.includes(p.slug))
    .map((p) => ({ ...p, image: `/images/work/${p.slug}.png`, tags: p.stack, note: p.status })),
  ...mockups.map((m) => ({ ...m, image: '/images/work/converse.png', tags: ['Mockup'], note: 'Design mockup, not a built product' })),
];

export default function Work() {
  return (
    <section id="work" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Ideas made tangible.</h2>
        <p className="mt-4 text-lg text-soft">One live product and one mockup.</p>

        <div className="mt-12 space-y-8">
          {items.map((item, i) => (
            <article
              key={item.name}
              className="grid items-center gap-10 rounded-3xl border border-line bg-surface p-6 shadow-[0_-12px_40px_rgb(0_0_0/.08)] transition-colors duration-400 md:p-12 lg:sticky lg:min-h-[32rem] lg:grid-cols-2"
              style={{ top: `${6 + i * 1.5}rem` }}
            >
              <div className={i % 2 ? '' : 'lg:order-2'}>
                <Monitor src={item.image} alt={`${item.name} home screen`} tilt={i % 2 ? 9 : -9} />
              </div>

              <div>
                <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">{item.name}</h3>
                <p className="mt-2 text-soft">{item.category}</p>
                <p className="mt-6 max-w-md text-lg leading-relaxed">{item.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-soft">{item.note}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener"
                    className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-medium text-paper"
                  >
                    {item.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
