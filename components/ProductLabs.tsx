import { facts } from '@/content/education';

export default function ProductLabs() {
  return (
    <section id="labs" data-narrate="labs" className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">What if?</h2>
        <p className="mt-4 max-w-xl border-l-2 border-dashed border-ivory/20 pl-4 text-sm italic text-muted">
          Side builds beyond SignalPrompt and the SNE Platform are still early — researching, validating, or not
          yet public. Rather than list them before they are ready, this section stays open. Browse what is live on
          GitHub in the meantime.
        </p>
        <a
          href={facts.github}
          target="_blank"
          rel="noopener"
          data-cursor="External Link"
          className="mt-8 inline-block font-mono text-xs uppercase tracking-wider text-ivory underline decoration-champagne/60 underline-offset-4"
        >
          {facts.github.replace('https://', '')}
        </a>
      </div>
    </section>
  );
}
