import { publications, publicationsPending } from '@/content/publications';
import { facts } from '@/content/education';

export default function EditorialInsights() {
  return (
    <section id="insights" className="border-t border-ivory/10 bg-obsidian px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Beyond the Title</h2>

        {publicationsPending || publications.length === 0 ? (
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
          <div className="mt-12">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              From &ldquo;Leveling Up Your Money Game&rdquo;, my LinkedIn newsletter
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {publications.map((p) => (
                <a
                  key={p.link}
                  href={p.link}
                  target="_blank"
                  rel="noopener"
                  className="block border border-ivory/10 p-6 transition-colors hover:border-champagne/50"
                >
                  <h3 className="font-grotesk text-xl font-semibold text-ivory">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.summary}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
