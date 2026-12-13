import type { Metadata } from 'next';
import { Space_Grotesk, Cormorant_Garamond, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import CustomCursor from '@/components/CustomCursor';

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

export const metadata: Metadata = {
  title: 'Paridhi Agarwal | Product Strategy, AI & Innovation',
  description:
    "Explore Paridhi Agarwal's work across product management, artificial intelligence, SaaS innovation, product discovery and strategic execution.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${cormorant.variable} ${plexMono.variable}`}>
      <body className="bg-obsidian text-ivory">
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
