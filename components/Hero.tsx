import Link from 'next/link';
import ArrowLabel from './ArrowLabel';
import FlipPad from './FlipPad';
import LocalTime from './LocalTime';
import Highlight from './Highlight';
import Portrait from './Portrait';

export default function Hero() {
  return (
    <section id="top" className="relative z-10 overflow-hidden rounded-b-[2rem] bg-paper px-6 pt-16 shadow-[0_18px_50px_-12px_rgb(0_0_0/.3)] transition-colors duration-400 md:rounded-b-[2.5rem] md:px-10">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(50% 60% at 78% 60%, var(--surface), transparent)' }}
      />
      <div className="relative mx-auto grid max-w-6xl border-b border-line lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center pt-8 pb-12 lg:py-[min(3rem,4svh)]">
          <LocalTime className="mb-8 lg:hidden" />
          <h1 className="text-[clamp(2.6rem,11vw,5rem)] leading-[1.05] font-semibold tracking-tight lg:text-[clamp(2.75rem,min(5.6vw,9svh),5rem)]">
            Hi, I&rsquo;m Paridhi.
            <span className="block text-soft">
              I am a<span className="sr-only"> Product Manager.</span>
            </span>
          </h1>
          <div className="mt-8 lg:mt-[min(2rem,3.5svh)]">
            <FlipPad />
          </div>
          <p className="mt-10 max-w-lg text-lg leading-relaxed text-soft lg:mt-[min(2.5rem,4svh)]">
            <Highlight text="Product Manager with 4.5+ years across AI SaaS, e-commerce, education, and BFSI lending. I take products from discovery to launch and have delivered 60+ features, from lending platforms to voice AI and AI agents. Today I lead a team of seven." />
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-[min(2rem,3.5svh)]">
            <a href="#contact" className="group flex items-center gap-4 rounded-full bg-ink py-1.5 pr-1.5 pl-6 font-medium text-paper">
              <ArrowLabel>Get in touch</ArrowLabel>
            </a>
            <Link href="/work" className="flex min-h-13 items-center rounded-full border border-line px-6 font-medium hover:border-ink">
              See my work
            </Link>
          </div>
        </div>

        <div className="relative flex items-end justify-center lg:justify-end">
          <Portrait />
        </div>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-y-1 py-4 text-sm tracking-wide text-soft uppercase md:grid-cols-3 md:items-center">
        <p>Available for work</p>
        <p className="md:text-center">Onsite, hybrid, or remote, worldwide</p>
        <a href="#skills" className="flex items-center gap-2 hover:text-ink md:justify-end">
          Scroll down to explore
          <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
            <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
