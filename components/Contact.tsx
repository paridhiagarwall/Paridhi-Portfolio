'use client';

import Link from 'next/link';
import { useState } from 'react';
import { facts } from '@/content/education';
import { capabilities } from '@/content/skills';
import ArrowLabel from './ArrowLabel';
import LocalTime from './LocalTime';

const PAGE_LINKS = [
  ['#about', 'About'],
  ['#work', 'Work'],
  ['#experience', 'My story'],
  ['#insights', 'Newsletter'],
];

const DRAFTS: Record<string, { subject: string; body: string }> = {
  'A PM role': {
    subject: 'Product Manager role at [Company]',
    body: `I'm [Your name] from [Company]. I came across your portfolio, and your work on AI products looks like a good fit for a Product Manager role we are hiring for.

Role: [Title]
Location: [City or remote]
What you would own: [One or two lines]`,
  },
  'AI product consulting': {
    subject: 'AI product consulting for [Company]',
    body: `I'm [Your name] from [Company]. I came across your portfolio, and I'd like your help with an AI product we are working on.

What we are building: [One or two lines]
Where we are stuck: [One or two lines]
Expected length: [Weeks or months]`,
  },
  'A quick conversation': {
    subject: 'Quick conversation with [Your name]',
    body: `I'm [Your name], and I work on [What you do]. I came across your portfolio and would like to talk for 15 to 20 minutes.

What I'd like to talk about: [Topic]`,
  },
};

const CLOSINGS: Record<string, string> = {
  'This week': 'Are you free for a call this week? Please send me a time that suits you.',
  'This month': 'Are you free for a call sometime this month? Please send me a few times that suit you.',
  'No rush': 'There is no rush on my side. Please reply whenever it suits you.',
};

const REASONS = Object.keys(DRAFTS);
const TIMING = Object.keys(CLOSINGS);

function Choice({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-lg font-semibold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input
              type="radio"
              name={legend}
              checked={value === o}
              onChange={() => onChange(o)}
              className="peer sr-only"
            />
            <span className="block rounded-full border border-line px-5 py-2.5 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper hover:border-ink">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [reason, setReason] = useState(REASONS[0]);
  const [timing, setTiming] = useState(TIMING[0]);

  const { subject, body } = DRAFTS[reason];
  const message = `Hi Paridhi,\n\n${body}\n\n${CLOSINGS[timing]}\n\nBest regards,\n[Your name]\n[Phone or LinkedIn]`;
  const mailto = `mailto:${facts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`;

  return (
    <section id="contact" className="night relative z-10 -mt-8 rounded-t-[2rem] bg-paper px-6 pt-20 pb-8 text-ink md:-mt-10 md:rounded-t-[2.5rem] md:px-10 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="wipe text-[clamp(2.75rem,11vw,7.5rem)] leading-none font-semibold tracking-tight">
          The next idea
          <span className="block text-ink/40">starts here.</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-soft">
          I&rsquo;m available for Product Manager roles anywhere, remote-first and worldwide. Pick what fits and
          I&rsquo;ll draft the mail for you.
        </p>

        <div className="mt-10 grid gap-8 rounded-3xl border border-line bg-surface p-6 transition-colors duration-400 md:p-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[1fr_auto] lg:gap-x-14">
          <div className="space-y-8">
            <Choice legend="What is it about?" options={REASONS} value={reason} onChange={setReason} />
            <Choice legend="How soon?" options={TIMING} value={timing} onChange={setTiming} />
          </div>
          <div
            aria-live="polite"
            className="rounded-2xl border border-line bg-paper p-6 text-sm leading-relaxed lg:row-span-2 lg:min-h-[29rem]"
          >
            <p className="border-b border-line pb-3 font-semibold">{subject}</p>
            <p className="pt-3 whitespace-pre-line">{message}</p>
          </div>
          <div>
            <a href={mailto} className="group inline-flex items-center gap-4 rounded-full bg-ink py-1.5 pr-1.5 pl-6 font-medium text-paper">
              <ArrowLabel>Open in my mail app</ArrowLabel>
            </a>
            <p className="mt-3 text-sm text-soft">Fill in the [brackets], then send.</p>
          </div>
        </div>

        <footer className="mt-16 border-t border-line pt-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
            <nav aria-labelledby="footer-skills">
              <h3 id="footer-skills" className="text-sm text-soft">
                Skills
              </h3>
              <ul className="mt-4 space-y-2.5">
                {capabilities.map((c) => (
                  <li key={c.id}>
                    <Link href={`/skills/${c.id}`} className="hover:underline">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="footer-pages">
              <h3 id="footer-pages" className="text-sm text-soft">
                This page
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PAGE_LINKS.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={facts.resumeHref} target="_blank" rel="noopener" className="hover:underline">
                    Resume
                  </a>
                </li>
              </ul>
            </nav>
            <div>
              <h3 className="text-sm text-soft">Reach me</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={`mailto:${facts.email}`} className="break-all hover:underline">
                    {facts.email}
                  </a>
                </li>
                <li>
                  <a href={facts.linkedin} target="_blank" rel="noopener" className="hover:underline">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={facts.github} target="_blank" rel="noopener" className="hover:underline">
                    GitHub
                  </a>
                </li>
              </ul>
              <LocalTime className="mt-6" />
            </div>
          </div>
          <p className="mt-12 pr-16 text-sm text-soft">Paridhi Agarwal, {facts.basedIn}</p>
        </footer>
      </div>
    </section>
  );
}
