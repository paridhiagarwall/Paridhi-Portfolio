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
  worksFor: { '@type': 'Organization', name: 'Geta.ai Labs' },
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
    "Product Manager with 4.5 years across AI, SaaS, and lending. Leads a team of seven at Geta.ai Labs and has shipped 15+ features across web, WhatsApp, and voice.",
  openGraph: {
    title: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
    description:
      "Product Manager with 4.5 years across AI, SaaS, and lending. Leads a team of seven at Geta.ai Labs and has shipped 15+ features across web, WhatsApp, and voice.",
    url: SITE_URL,
    siteName: 'Paridhi Agarwal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
    description:
      "Product Manager with 4.5 years across AI, SaaS, and lending. Leads a team of seven at Geta.ai Labs and has shipped 15+ features across web, WhatsApp, and voice.",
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
