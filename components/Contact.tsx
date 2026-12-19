'use client';

import { useState } from 'react';
import { facts } from '@/content/education';

const REASONS = ['A PM role', 'AI product consulting', 'A quick conversation'];
const TIMING = ['This week', 'This month', 'No rush'];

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

  const subject = encodeURIComponent(`${reason} (${timing.toLowerCase()})`);
  const body = encodeURIComponent(`Hi Paridhi,\n\nI'd like to talk about: ${reason.toLowerCase()}.\nTiming: ${timing.toLowerCase()}.\n\n`);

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
            <a
              href={`mailto:${facts.email}?subject=${subject}&body=${body}`}
              className="inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper"
            >
              Write the email
            </a>
            <p className="mt-3 text-sm text-soft">Opens your mail app with the first lines filled in.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
