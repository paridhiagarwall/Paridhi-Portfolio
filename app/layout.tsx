import type { Metadata } from 'next';
import { Onest, Space_Grotesk, Cormorant_Garamond, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import CustomCursor from '@/components/CustomCursor';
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

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['italic', 'normal'],
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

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
    <html lang="en" className={`${onest.variable} ${spaceGrotesk.variable} ${cormorant.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body className="bg-obsidian text-ivory">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
