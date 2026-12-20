import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import './globals.css';
import BackToTop from '@/components/BackToTop';
import MotionProvider from '@/components/MotionProvider';
import { education, facts } from '@/content/education';

const SITE_URL = 'https://paridhi-agarwal.vercel.app';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Paridhi Agarwal',
  jobTitle: 'Product Manager',
  url: SITE_URL,
  email: `mailto:${facts.email}`,
  worksFor: { '@type': 'Organization', name: 'Geta AI Labs' },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
  address: { '@type': 'PostalAddress', addressLocality: facts.basedIn },
  sameAs: [facts.linkedin, facts.github],
};

const onest = Onest({ variable: '--font-onest', subsets: ['latin'] });

// Runs before first paint so a saved dark theme never flashes light.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{};`;

// The opening screen plays once per visit, and only when someone lands at the top of the home page.
const introScript = `try{if(location.pathname!=='/'||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('intro'))document.documentElement.dataset.intro='off';sessionStorage.setItem('intro','1')}catch{document.documentElement.dataset.intro='off'}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Paridhi Agarwal | Product Manager, AI and SaaS',
    template: '%s | Paridhi Agarwal',
  },
  description:
    "Product Manager with 4.5+ years across AI, SaaS, and lending. Coordinates a team of seven at Geta AI Labs that has shipped 15+ features across web, WhatsApp, and voice.",
  openGraph: {
    title: 'Paridhi Agarwal | Product Manager, AI and SaaS',
    description:
      "Product Manager with 4.5+ years across AI, SaaS, and lending. Coordinates a team of seven at Geta AI Labs that has shipped 15+ features across web, WhatsApp, and voice.",
    url: SITE_URL,
    siteName: 'Paridhi Agarwal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paridhi Agarwal | Product Manager, AI and SaaS',
    description:
      "Product Manager with 4.5+ years across AI, SaaS, and lending. Coordinates a team of seven at Geta AI Labs that has shipped 15+ features across web, WhatsApp, and voice.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={onest.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript + introScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>
          {children}
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
