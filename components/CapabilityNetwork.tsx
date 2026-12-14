import { capabilities } from '@/content/skills';

export default function CapabilityNetwork() {
  return (
    <section id="capabilities" className="border-t border-ivory/10 bg-obsidian px-6 py-14 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Tools & stack.</h2>

        <div className="mt-10 divide-y divide-ivory/10 border-t border-ivory/10">
          {capabilities.map((c) => (
            <div
              key={c.id}
              className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
            >
              <h3 className="shrink-0 font-grotesk text-lg font-semibold text-ivory md:w-52">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{c.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
