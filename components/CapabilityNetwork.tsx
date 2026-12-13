import { capabilities } from '@/content/skills';

export default function CapabilityNetwork() {
  return (
    <section id="capabilities" data-narrate="capabilities" className="border-t border-ivory/10 bg-obsidian px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Connecting what matters.</h2>
        <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
          Five capabilities that work together, not a skill bar in sight.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {capabilities.map((c) => (
            <div
              key={c.id}
              className="group rounded-2xl border border-ivory/10 p-6 transition-colors hover:border-champagne/50"
            >
              <h3 className="font-grotesk text-xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
