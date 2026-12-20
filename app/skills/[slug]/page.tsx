import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Monitor from '@/components/Monitor';
import Nav from '@/components/Nav';
import StackCard from '@/components/StackCard';
import { capabilities } from '@/content/skills';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const skill = capabilities.find((c) => c.id === slug);
  return skill ? { title: skill.title, description: skill.summary } : {};
}

export default async function SkillPage({ params }: Props) {
  const { slug } = await params;
  const index = capabilities.findIndex((c) => c.id === slug);
  if (index < 0) notFound();
  const skill = capabilities[index];
  const next = capabilities[(index + 1) % capabilities.length];

  return (
    <>
      <Nav initial="#skills" />
      {/* The door frame you walked through, in the paint of that door. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] hidden rounded-[2.5rem] border-4 lg:block"
        style={{ borderColor: skill.paint, boxShadow: `0 0 0 3rem ${skill.paint}` }}
      />
      <main className="px-6 pt-28 pb-28 md:px-10 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <Link href="/#skills" className="mb-6 inline-block underline underline-offset-4 lg:hidden">
            Back to the doors
          </Link>
          <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">{skill.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{skill.summary}</p>

          <div className="mt-14 space-y-8">
            {skill.evidence.map((item, i) => (
              <StackCard key={item.title} index={i}>
                <div className={i % 2 ? '' : 'lg:order-2'}>
                  {'image' in item.visual ? (
                    <Monitor src={item.visual.image} alt={item.visual.alt} tilt={i % 2 ? 9 : -9} />
                  ) : (
                    <p
                      className="flex min-h-44 flex-col justify-end rounded-2xl p-6 md:aspect-[4/3] text-white md:p-9"
                      style={{
                        backgroundColor: skill.paint,
                        backgroundImage: 'linear-gradient(140deg, rgb(255 255 255 / .12), transparent 45%, rgb(0 0 0 / .25))',
                      }}
                    >
                      <span
                        className={`leading-none font-bold tracking-tighter ${
                          item.visual.stat.length > 5 ? 'text-5xl md:text-7xl' : 'text-7xl md:text-9xl'
                        }`}
                      >
                        {item.visual.stat}
                      </span>
                      <span className="mt-3 text-lg md:mt-4">{item.visual.label}</span>
                    </p>
                  )}
                </div>
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{item.title}</h2>
                  <p className="mt-3 text-soft">{item.where}</p>
                  <p className="mt-4 max-w-md text-lg md:mt-6 leading-relaxed">{item.text}</p>
                  <ul className="mt-5 flex flex-wrap md:mt-6 gap-2">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener"
                      className="mt-7 inline-block rounded-full bg-ink px-6 py-3 font-medium text-paper"
                    >
                      {item.link.label}
                    </a>
                  )}
                </div>
              </StackCard>
            ))}
          </div>

          <Link
            href={`/skills/${next.id}`}
            className="mt-20 block border-t border-line pt-8 text-3xl font-semibold tracking-tight hover:underline md:text-5xl"
          >
            <span className="mb-2 block text-lg font-normal tracking-normal text-soft">Next door</span>
            {next.title}
          </Link>
        </div>
      </main>
      <Link
        href="/#skills"
        className="fixed bottom-5 left-5 z-40 hidden rounded-full border border-line bg-surface px-5 py-2.5 font-medium shadow-lg lg:block"
      >
        Back to the doors
      </Link>
    </>
  );
}
