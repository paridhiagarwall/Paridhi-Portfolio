import { productThinkingStages } from '@/content/productThinking';

export default function ProductThinkingScene() {
  return (
    <section id="product-thinking" className="bg-[#1a1817] px-6 py-20 text-[#f2ede8] md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="wipe max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          How a feature goes from signal to live.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {productThinkingStages.map((s, i) => (
            <li key={s.stage} className="border-t border-white/25 pt-5">
              <span className="text-5xl font-bold tracking-tighter text-[#efb08c]">{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold">{s.stage}</h3>
              <p className="mt-2 font-medium">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#b0a8a1]">{s.description.replace(' — ', ', ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
