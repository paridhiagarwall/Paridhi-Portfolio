import type { ReactNode } from 'react';

export default function Marquee({
  children,
  duration = 28,
  className = '',
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee" style={{ animationDuration: `${duration}s` }}>
        <div className="flex shrink-0 gap-6 pr-6">{children}</div>
        <div className="flex shrink-0 gap-6 pr-6" aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  );
}
