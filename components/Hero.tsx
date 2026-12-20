import Image from 'next/image';
import { facts } from '@/content/education';
import FlipPad from './FlipPad';
import LocalTime from './LocalTime';
import ThemePull from './ThemePull';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-16 md:px-10">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(50% 60% at 78% 60%, var(--surface), transparent)' }}
      />
      <ThemePull className="absolute top-10 right-4 z-10 hidden min-[360px]:flex lg:hidden" ropeClassName="h-24" />
      <div className="relative mx-auto grid max-w-6xl border-b border-line lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center pt-8 pb-12 lg:pt-12">
          <LocalTime className="mb-8 lg:hidden" />
          <h1 className="text-[clamp(2.6rem,11vw,5rem)] leading-[1.05] font-semibold tracking-tight lg:text-[clamp(3.4rem,5.6vw,5rem)]">
            Hi, I&rsquo;m Paridhi.
            <span className="block text-soft">
              I am a<span className="sr-only"> Product Manager.</span>
            </span>
          </h1>
          <div className="mt-8">
            <FlipPad />
          </div>
          <p className="mt-10 max-w-lg text-lg leading-relaxed text-soft">
            I scope, prototype, and ship web, WhatsApp, and voice AI agents at Geta AI Labs, where I lead a team of
            seven.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-ink px-6 py-3 font-medium text-paper">
              Get in touch
            </a>
            <a href="#work" className="rounded-full border border-line px-6 py-3 font-medium hover:border-ink">
              See my work
            </a>
          </div>
        </div>

        <div className="relative flex items-end justify-center lg:justify-end">
          <Image
            src="/images/paridhi-cutout.png"
            alt="Paridhi Agarwal, smiling, in glasses and a blazer"
            width={800}
            height={800}
            priority
            sizes="(min-width: 1024px) 620px, 90vw"
            className="w-full max-w-[26rem] grayscale lg:absolute lg:-right-8 lg:bottom-0 lg:w-[116%] lg:max-w-none"
          />
        </div>
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-1 py-4 text-sm text-soft">
        <p>Open to PM roles</p>
        <p>{facts.basedIn}, remote, or relocating</p>
        <p>4.5+ years in product</p>
      </div>
    </section>
  );
}
