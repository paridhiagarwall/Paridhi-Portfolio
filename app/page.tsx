import Nav from '@/components/Nav';
import CinematicHero from '@/components/CinematicHero';
import { projects } from '@/content/projects';
import { experience } from '@/content/experience';
import { capabilities } from '@/content/skills';
import { facts } from '@/content/education';

function PhaseStub({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <section id={id} className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">{title}</h2>
        <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">{note}</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <CinematicHero />

        <PhaseStub
          id="about"
          title="More than a designation."
          note="Phase 3 — full cinematic About section not yet built."
        />

        <section id="work" className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Ideas made tangible.</h2>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
              Phase 2 — spatial 3D gallery not yet built. Verified projects below.
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {projects.map((p) => (
                <div key={p.slug} className="border border-ivory/10 p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-champagne">{p.category}</p>
                  <h3 className="mt-2 font-grotesk text-2xl font-semibold text-ivory">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener" className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-chrome underline">
                      {p.linkLabel}
                    </a>
                  ) : (
                    <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">{p.linkLabel}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-t border-ivory/10 bg-obsidian px-6 py-28 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">
              Experience is cumulative. So is perspective.
            </h2>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
              Phase 3 — architectural timeline treatment not yet built. Verified roles below.
            </p>
            <div className="mt-12 flex flex-col gap-10">
              {experience.map((job) => (
                <div key={job.company} className="border-t border-ivory/10 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-grotesk text-xl font-semibold text-ivory">{job.role}</h3>
                    <span className="font-mono text-xs text-champagne">{job.dates}</span>
                  </div>
                  <p className="text-sm text-muted">
                    {job.company}, {job.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PhaseStub id="labs" title="What if?" note="Phase 3 — product labs section not yet built." />

        <section className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Connecting what matters.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.id} className="border border-ivory/10 p-5">
                  <h3 className="font-grotesk text-lg font-semibold text-champagne">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted">{c.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PhaseStub
          id="insights"
          title="Beyond the Title"
          note="Pending — real LinkedIn article links needed before this ships."
        />

        <section id="contact" className="border-t border-ivory/10 bg-obsidian px-6 py-32 text-center">
          <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">The next idea starts here.</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            Let&rsquo;s explore what happens when curiosity, technology and product thinking come together.
          </p>
          <div className="mt-8 flex flex-col items-center gap-2 font-mono text-sm text-chrome">
            <a href={`mailto:${facts.email}`}>{facts.email}</a>
            <a href={facts.linkedin} target="_blank" rel="noopener">
              {facts.linkedin.replace('https://', '')}
            </a>
            <a href={facts.github} target="_blank" rel="noopener">
              {facts.github.replace('https://', '')}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
