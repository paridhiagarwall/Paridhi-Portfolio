import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import { facts } from '@/content/education';

const SITE_URL = 'https://paridhi-agarwal.vercel.app';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Paridhi Agarwal',
  jobTitle: 'Product Manager',
  url: SITE_URL,
  email: `mailto:${facts.email}`,
  worksFor: { '@type': 'Organization', name: 'Geta AI Labs' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Delhi' },
  address: { '@type': 'PostalAddress', addressLocality: facts.basedIn },
  sameAs: [facts.linkedin, facts.github],
};

const onest = Onest({ variable: '--font-onest', subsets: ['latin'] });

// Runs before first paint so a saved dark theme never flashes light.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
    template: '%s | Paridhi Agarwal',
  },
  description:
    "Product Manager who cuts prototyping time 40% and feature turnaround 58% using Claude Code and AI coding tools — 4.5+ years building AI products across SaaS and CRM.",
  openGraph: {
    title: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
    description:
      "Product Manager who cuts prototyping time 40% and feature turnaround 58% using Claude Code and AI coding tools — 4.5+ years building AI products across SaaS and CRM.",
    url: SITE_URL,
    siteName: 'Paridhi Agarwal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
    description:
      "Product Manager who cuts prototyping time 40% and feature turnaround 58% using Claude Code and AI coding tools — 4.5+ years building AI products across SaaS and CRM.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={onest.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
