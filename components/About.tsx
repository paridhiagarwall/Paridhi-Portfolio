import { awards } from '@/content/awards';
import { education } from '@/content/education';

const METRICS = [
  { value: '4.5+', label: 'years in product' },
  { value: '15+', label: 'features shipped at Geta AI Labs' },
  { value: '92%+', label: 'client CSAT at Synoriq' },
];

export default function About() {
  return (
    <section id="about" className="bg-surface px-6 py-20 transition-colors duration-400 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">How I work.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            I&rsquo;m a Technical Product Manager with 4.5+ years across AI, SaaS, and lending. At Geta AI Labs, I lead a team
            of seven and prototype features in Claude Code before engineering handoff, which cut prototyping time by 40%.
            Before this, I owned the roadmap for a five-language voice AI product at LiaPlus AI and deployed lending
            platforms for NBFC clients at Synoriq.
          </p>
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {METRICS.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between py-4">
                  <dt className="text-soft">{m.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight">{m.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-8 font-semibold">Education</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {education.map((e) => (
                <li key={e.credential}>
                  {e.credential}
                  <span className="block text-soft">
                    {e.institution}, {e.date}
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-semibold">Award</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {awards.map((a) => (
                <li key={a.title}>
                  {a.title}
                  <span className="block text-soft">{a.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
