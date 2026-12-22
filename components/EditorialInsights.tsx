import { newsletters } from '@/content/publications';
import Marquee from './Marquee';

const [featured, second] = newsletters;

export default function EditorialInsights() {
  return (
    <section id="insights" className="bg-surface py-20 transition-colors duration-400 md:py-28 lg:py-[min(7rem,10svh)]">
      <div className="mx-auto max-w-6xl px-6 md:px-10 xl:px-0">
        <h2 className="wipe text-4xl font-semibold tracking-tight md:text-6xl">Newsletter.</h2>
        <p className="mt-4 text-lg text-soft">
          <a href={featured.url} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-4">
            {featured.name}
          </a>{' '}
          goes out to {featured.subscribers.toLocaleString('en-US')} subscribers on LinkedIn.
        </p>
      </div>

      <Marquee duration={featured.articles.length * 11} className="mt-10 py-2">
        {featured.articles.map((p) => (
          <a
            key={p.link}
            href={p.link}
            target="_blank"
            rel="noopener"
            className="block w-80 shrink-0 rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-ink"
          >
            <h3 className="text-xl leading-snug font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-soft">{p.summary}</p>
          </a>
        ))}
      </Marquee>

      <div className="mx-auto max-w-6xl px-6 md:px-10 xl:px-0">
        <p className="mt-10 max-w-2xl text-lg text-soft">
          I also wrote{' '}
          <a href={second.url} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-4">
            {second.name}
          </a>
          : {second.articles.length} editions on budgeting, cash flow, and financial literacy, with{' '}
          {second.subscribers.toLocaleString('en-US')} subscribers.
        </p>
      </div>
    </section>
  );
}
