import Monitor from './Monitor';
import StackCard from './StackCard';
import { mockups } from '@/content/mockups';
import { projects } from '@/content/projects';
import { facts } from '@/content/education';

const HIDDEN = ['sne-platform'];

export const workItems = [
  ...projects
    .filter((p) => !HIDDEN.includes(p.slug))
    .map((p) => ({ ...p, image: `/images/work/${p.slug}.png`, tags: p.stack, note: p.status })),
  ...mockups.map((m) => ({ ...m, image: '/images/work/converse.png', tags: ['Mockup'], note: 'Design mockup, not a built product' })),
];

export default function Work() {
  return (
    <section id="work">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">Things I built.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">One live product I run end to end, and one design mockup.</p>

        <div className="mt-12 space-y-8">
          {workItems.map((item, i) => (
            <StackCard key={item.name} index={i}>
              <div className={i % 2 ? '' : 'lg:order-2'}>
                <Monitor src={item.image} alt={`${item.name} home screen`} tilt={i % 2 ? 9 : -9} />
              </div>

              <div>
                <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">{item.name}</h3>
                <p className="mt-2 text-soft">{item.category}</p>
                <p className="mt-4 max-w-md text-lg md:mt-6 leading-relaxed">{item.description}</p>
                <ul className="mt-5 flex flex-wrap md:mt-6 gap-2">
                  {item.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-soft md:mt-6">{item.note}</p>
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
            </StackCard>
          ))}
        </div>

        <p className="mt-12 max-w-xl text-lg text-soft">
          A few more builds are still in early testing and not public yet. Everything ready to inspect is on{' '}
          <a href={facts.github} target="_blank" rel="noopener" className="text-ink underline underline-offset-4">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
