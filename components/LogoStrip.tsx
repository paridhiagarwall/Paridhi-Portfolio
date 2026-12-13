import Image from 'next/image';

interface LogoCard {
  name: string;
  detail: string;
  src: string;
}

const CARDS: LogoCard[] = [
  { name: 'Geta AI Labs', detail: 'Product Manager — Sep 2025 to Present', src: '/images/logos/geta.webp' },
  { name: 'LiaPlus AI', detail: 'Associate Product Manager — Dec 2024 to Aug 2025', src: '/images/logos/liaplus.jpeg' },
  { name: 'Synoriq', detail: 'Associate Product Manager — May 2022 to Dec 2024', src: '/images/logos/synoriq.jpeg' },
  { name: 'University of Delhi', detail: 'MBA', src: '/images/logos/delhi-university.jpeg' },
];

export default function LogoStrip() {
  return (
    <section className="border-t border-ivory/10 bg-obsidian px-6 py-20 md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">Where I&rsquo;ve built</p>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {CARDS.map((card, i) => (
            <div key={card.name} className="group [perspective:800px]">
              <div
                className="relative h-28 w-full animate-logo-flip [transform-style:preserve-3d] motion-reduce:animate-none"
                style={{ animationDelay: `${i * 0.9}s` }}
              >
                <div className="absolute inset-0 flex items-center justify-center rounded-lg border border-ivory/10 bg-graphite p-4 [backface-visibility:hidden]">
                  <Image
                    src={card.src}
                    alt={card.name}
                    width={120}
                    height={64}
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg border border-champagne/20 bg-graphite p-3 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="font-grotesk text-sm font-semibold text-ivory">{card.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{card.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
