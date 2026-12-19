'use client';

import { useSyncExternalStore } from 'react';

function subscribeClock(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const inPune = (options: Intl.DateTimeFormatOptions) =>
  new Date().toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', ...options });

const puneTime = () => inPune({ hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', '');
const puneDate = () => inPune({ day: 'numeric', month: 'long', year: 'numeric' }).replace(/ (\d{4})$/, ', $1');

export default function LocalTime({ className = '', dateClassName = 'flex' }: { className?: string; dateClassName?: string }) {
  const time = useSyncExternalStore(subscribeClock, puneTime, () => '');
  const date = useSyncExternalStore(subscribeClock, puneDate, () => '');

  return (
    <p
      title="Time in Pune, India"
      className={`flex w-fit items-center gap-1.5 rounded-xl border border-line px-2.5 py-1.5 text-xs whitespace-nowrap lg:gap-2.5 lg:px-4 lg:text-sm text-soft ${className}`}
    >
      Local time
      <span className="min-w-13 lg:min-w-16 font-medium text-ink tabular-nums">{time}</span>
      <span className={`items-center gap-1.5 lg:gap-2.5 ${dateClassName}`}>
        <span aria-hidden className="h-1 w-1 rounded-full bg-soft" />
        {date}
      </span>
    </p>
  );
}
