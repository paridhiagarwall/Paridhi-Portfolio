import ArrowLabel from './ArrowLabel';
import FlipPad from './FlipPad';
import LocalTime from './LocalTime';
import Highlight from './Highlight';
import Portrait from './Portrait';
import SkillCard from './SkillCard';
import ThemePull from './ThemePull';

export default function Hero() {
  return (
    <section id="top" className="relative z-10 overflow-hidden rounded-b-[2rem] bg-paper px-6 pt-16 shadow-[0_18px_50px_-12px_rgb(0_0_0/.3)] transition-colors duration-400 md:rounded-b-[2.5rem] md:px-10">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{ background: 'radial-gradient(50% 60% at 78% 60%, var(--surface), transparent)' }}
      />
      <ThemePull className="absolute top-10 right-4 z-10 hidden min-[360px]:block lg:hidden" length={96} />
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
            <Highlight text="Today I’m a Product Manager at Geta AI Labs, building AI products for web, WhatsApp, and voice. I set the strategy, own the roadmap, and lead a team of seven that has shipped 15+ features." />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="group flex items-center gap-4 rounded-full bg-ink py-1.5 pr-1.5 pl-6 font-medium text-paper">
              <ArrowLabel>Get in touch</ArrowLabel>
            </a>
            <a href="#work" className="flex min-h-13 items-center rounded-full border border-line px-6 font-medium hover:border-ink">
              See my work
            </a>
          </div>
        </div>

        <div className="relative flex items-end justify-center lg:justify-end">
          <Portrait />
          <SkillCard className="absolute bottom-8 left-0 rounded-full border border-line bg-surface/90 px-5 py-2.5 text-sm font-medium shadow-lg transition-colors hover:border-ink lg:-left-4 xl:left-2" />
        </div>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-y-1 py-4 text-sm tracking-wide text-soft uppercase md:grid-cols-3 md:items-center">
        <p>Available for work</p>
        <p className="md:text-center">Onsite, hybrid, remote, worldwide</p>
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
