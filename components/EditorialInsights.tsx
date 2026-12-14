import { newsletters, publicationsPending } from '@/content/publications';
import { facts } from '@/content/education';
import Marquee from './Marquee';

export default function EditorialInsights() {
  const hasContent = !publicationsPending && newsletters.some((n) => n.articles.length > 0);

  return (
    <section id="insights" className="border-t border-ivory/10 bg-obsidian px-6 py-20 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Newsletter.</h2>

        {!hasContent ? (
          <>
            <p className="mt-4 max-w-xl border-l-2 border-dashed border-ivory/20 pl-4 text-sm italic text-muted">
              Essays and LinkedIn posts will appear here once real titles and links are added — nothing fabricated
              in the meantime.
            </p>
            <a
              href={facts.linkedin}
              target="_blank"
              rel="noopener"
              data-cursor="External Link"
              className="mt-8 inline-block font-mono text-xs uppercase tracking-wider text-ivory underline decoration-champagne/60 underline-offset-4"
            >
              Read on LinkedIn
            </a>
          </>
        ) : (
          <div className="mt-12 space-y-16">
            {newsletters.map((newsletter) => (
              <div key={newsletter.name}>
                <a
                  href={newsletter.url}
                  target="_blank"
                  rel="noopener"
                  data-cursor="External Link"
                  className="font-grotesk text-2xl font-semibold text-ivory hover:text-champagne"
                >
                  {newsletter.name}
                </a>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
                  LinkedIn newsletter &middot; {newsletter.subscribers.toLocaleString()} subscribers
                </p>
                {newsletter.name === 'Beyond the Title' ? (
                  <div className="mt-6">
                    <Marquee duration={newsletter.articles.length * 8}>
                      {newsletter.articles.map((p) => (
                        <a
                          key={p.link}
                          href={p.link}
                          target="_blank"
                          rel="noopener"
                          className="block w-[320px] shrink-0 border border-ivory/10 p-6 transition-colors hover:border-champagne/50"
                        >
                          <h3 className="font-grotesk text-xl font-semibold text-ivory">{p.title}</h3>
                          <p className="mt-2 text-sm text-muted">{p.summary}</p>
                        </a>
                      ))}
                    </Marquee>
                  </div>
                ) : (
                  <a
                    href={newsletter.url}
                    target="_blank"
                    rel="noopener"
                    data-cursor="External Link"
                    className="mt-6 block max-w-md border border-ivory/10 p-6 transition-colors hover:border-champagne/50"
                  >
                    <p className="text-sm text-muted">
                      {newsletter.articles.length} editions on budgeting, cash flow, and financial literacy.
                    </p>
                    <span className="mt-3 inline-block font-mono text-xs uppercase tracking-wider text-ivory underline decoration-champagne/60 underline-offset-4">
                      Read on LinkedIn
                    </span>
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
