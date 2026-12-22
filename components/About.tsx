import { awards } from '@/content/awards';
import { education } from '@/content/education';
import Highlight from './Highlight';

// Career totals from the resume summary. They appear only here, so the rest of the page can tell the story.
const METRICS = [
  { value: '4.5+', label: 'years in product' },
  { value: '60+', label: 'features delivered' },
  { value: '150+', label: 'PRDs, BRDs, and user stories' },
];

export default function About() {
  return (
    <section id="about" className="bg-surface px-6 py-20 transition-colors duration-400 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">About me.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div className="space-y-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            <p>
              I&rsquo;m a Product Manager who has worked across B2B and B2C AI SaaS, e-commerce, education, and BFSI
              lending.
            </p>
            <p>
              <Highlight text="I started on loan origination and loan management systems at Synoriq, moved to multilingual voice AI at LiaPlus AI, and now work on agentic AI at Geta AI Labs." />
            </p>
            <p>
              The job has stayed the same at its core: find the real problem, write it down clearly, and stay with the
              team until it ships.
            </p>
          </div>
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
            <h3 className="mt-8 font-semibold">Awards</h3>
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
