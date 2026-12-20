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
        <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">About me.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div className="space-y-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            <p>
              I&rsquo;m a Product Manager with 4.5+ years of experience in AI, SaaS, and digital lending.
            </p>
            <p>
              I started at Synoriq, where I worked on lending platforms for 5+ NBFC clients and helped cut development
              rework by 60%. I then moved to LiaPlus AI, where I owned the roadmap for a voice AI product in five
              languages and contributed to the MeitY Mitra government launch.
            </p>
            <p>
              Today I&rsquo;m at Geta AI Labs, working on AI products for web, WhatsApp, and voice. I coordinate a team
              of seven, and we&rsquo;ve shipped 15+ features.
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
