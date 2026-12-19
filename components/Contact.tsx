'use client';

import { useState } from 'react';
import { facts } from '@/content/education';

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
    <section id="contact" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">The next idea starts here.</h2>
          <ul className="mt-10 divide-y divide-line border-y border-line text-lg">
            <li>
              <a href={`mailto:${facts.email}`} className="block py-4 break-all hover:underline">
                {facts.email}
              </a>
            </li>
            <li>
              <a href={facts.linkedin} target="_blank" rel="noopener" className="block py-4 hover:underline">
                {facts.linkedin.replace('https://', '')}
              </a>
            </li>
            <li>
              <a href={facts.github} target="_blank" rel="noopener" className="block py-4 hover:underline">
                {facts.github.replace('https://', '')}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-8 rounded-3xl border border-line bg-surface p-7 transition-colors duration-400 md:p-10">
          <Choice legend="What is it about?" options={REASONS} value={reason} onChange={setReason} />
          <Choice legend="How soon?" options={TIMING} value={timing} onChange={setTiming} />
          <div>
            <h3 className="text-lg font-semibold">Your email</h3>
            <div aria-live="polite" className="mt-3 rounded-2xl border border-line bg-paper p-5 text-sm leading-relaxed">
              <p className="border-b border-line pb-3 font-semibold">{subject}</p>
              <p className="pt-3 whitespace-pre-line">{message}</p>
            </div>
          </div>
          <div>
            <a
              href={mailto}
              className="inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper"
            >
              Open in my mail app
            </a>
            <p className="mt-3 text-sm text-soft">Fill in the [brackets], then send.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
