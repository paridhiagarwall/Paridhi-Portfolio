'use client';

import Link from 'next/link';
import { useState } from 'react';
import { facts } from '@/content/education';
import { capabilities } from '@/content/skills';
import ArrowLabel from './ArrowLabel';
import LocalTime from './LocalTime';

const PAGE_LINKS = [
  ['#experience', 'My story'],
  ['#insights', 'Newsletter'],
];

// Brand marks for the footer's contact links.
const SOCIAL = [
  {
    label: `Email ${facts.email}`,
    href: `mailto:${facts.email}`,
    icon: (
      <path
        d="M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: 'LinkedIn',
    href: facts.linkedin,
    icon: (
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z"
      />
    ),
  },
  {
    label: 'GitHub',
    href: facts.github,
    icon: (
      <path
        fill="currentColor"
        d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z"
      />
    ),
  },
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
    <section
      id="contact"
      className="night relative z-10 -mt-8 rounded-t-[2rem] bg-paper px-6 pt-20 pb-8 text-ink md:-mt-10 md:rounded-t-[2.5rem] md:px-10 md:pt-28 lg:pt-[max(5rem,min(7rem,12svh))]"
    >
      <div className="mx-auto max-w-6xl">
        {/* On desktop the pitch and choices sit left and the draft sits right, so it all fits one screen. */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-x-14 lg:gap-y-0">
          <div className="lg:col-start-1">
            <h2 className="wipe text-[clamp(2.75rem,11vw,7.5rem)] leading-none font-semibold tracking-tight lg:text-[clamp(2.75rem,min(5.6vw,8.5svh),5.5rem)]">
              <span className="block whitespace-nowrap">The next idea</span>
              <span className="block text-ink/40">starts here.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-soft lg:mt-[min(1.5rem,3svh)] lg:text-base">
              I&rsquo;m available for Product Manager roles anywhere, remote-first and worldwide. Pick what fits and
              I&rsquo;ll draft the mail for you.
            </p>
          </div>
          <div className="space-y-6 lg:col-start-1 lg:mt-[min(2rem,3svh)] lg:space-y-[min(1.5rem,2.5svh)]">
            <Choice legend="What is it about?" options={REASONS} value={reason} onChange={setReason} />
            <Choice legend="How soon?" options={TIMING} value={timing} onChange={setTiming} />
          </div>
          <div
            aria-live="polite"
            className="rounded-3xl border border-line bg-surface p-6 text-sm leading-relaxed transition-colors duration-400 md:p-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center"
          >
            <p className="border-b border-line pb-3 font-semibold">{subject}</p>
            <p className="pt-3 whitespace-pre-line">{message}</p>
          </div>
          <div className="lg:col-start-1 lg:mt-[min(2rem,3svh)]">
            <a
              href={mailto}
              className="group inline-flex items-center gap-4 rounded-full bg-ink py-1.5 pr-1.5 pl-6 font-medium text-paper"
            >
              <ArrowLabel>Open in my mail app</ArrowLabel>
            </a>
            <p className="mt-3 text-sm text-soft">Fill in the [brackets], then send.</p>
          </div>
        </div>

        <footer className="mt-16 border-t border-line pt-10 lg:mt-[min(4rem,10svh)]">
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
              <ul className="mt-4 flex gap-3">
                {SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      title={item.label}
                      {...(item.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' })}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5">
                        {item.icon}
                      </svg>
                    </a>
                  </li>
                ))}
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
