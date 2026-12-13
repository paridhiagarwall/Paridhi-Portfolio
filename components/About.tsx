import Image from 'next/image';
import { facts, education } from '@/content/education';
import { awards } from '@/content/awards';

export default function About() {
  return (
    <section id="about" data-narrate="about" className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-14 md:grid-cols-[280px_1fr]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ivory/10">
          <Image
            src="/images/paridhi-portrait.png"
            alt="Paridhi Agarwal"
            fill
            sizes="280px"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-5xl">More than a designation.</h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chrome">
            I&rsquo;m a Product Manager with 4.5+ years building AI products across SaaS and CRM. I currently lead a
            team of seven at Geta AI Labs, writing PRDs and user stories for AI agent products and taking 15+
            features from mockup to release with engineering. I use Claude Code, Codex and other AI coding tools
            for prototyping, cutting prototyping time by 40% and feature turnaround by 58%, and n8n for workflow
            automation. Before this, I was an Associate Product Manager at LiaPlus AI and Synoriq, delivering
            voice AI and enterprise platforms for 5+ enterprise clients.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ivory/10 pt-8 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Experience</dt>
              <dd className="mt-1 text-ivory">{facts.experience}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Based in</dt>
              <dd className="mt-1 text-ivory">{facts.basedIn}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Education</dt>
              <dd className="mt-1 text-ivory">
                {education.map((e) => `${e.credential}, ${e.institution}`).join(' · ')}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-2 border-t border-ivory/10 pt-8">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted">Awards and recognition</h3>
            {awards.map((a) => (
              <p key={a.title} className="text-sm text-chrome">
                <span className="text-ivory">{a.title}</span> — {a.note}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
