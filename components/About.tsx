import Image from 'next/image';
import { facts } from '@/content/education';
import { awards } from '@/content/awards';

export default function About() {
  return (
    <section id="about" className="border-t border-ivory/10 bg-graphite px-6 py-20 md:px-10">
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
          <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-5xl">How I work.</h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chrome">
            I&rsquo;m a Product Manager with 4.5+ years across AI, SaaS, and enterprise lending. At Geta AI Labs, I
            lead a team of seven and use Claude Code, Codex, and n8n to turn rough specs into working prototypes
            before engineering touches a sprint—cutting feature turnaround by 58%. Before this, I built
            multilingual voice AI at LiaPlus AI and enterprise lending platforms at Synoriq.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Years in product</dt>
              <dd className="mt-1 text-ivory">{facts.experience}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Features shipped</dt>
              <dd className="mt-1 text-ivory">15+ AI features</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Client CSAT</dt>
              <dd className="mt-1 text-ivory">92%+</dd>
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
