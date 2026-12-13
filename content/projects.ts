export interface ProjectEntry {
  slug: string;
  name: string;
  category: string;
  description: string;
  link: string | null;
  linkLabel: string;
}

/**
 * Only projects Paridhi explicitly cleared for public display.
 * product-discovery-lab and Documents-Documentation are internal
 * employer work product and must never be added here.
 */
export const projects: ProjectEntry[] = [
  {
    slug: 'signalprompt',
    name: 'SignalPrompt',
    category: 'Full-stack, live product',
    description: 'AI SaaS platform. Frontend and backend fully built, with recurring billing live.',
    link: 'https://signal-prompt.vercel.app/',
    linkLabel: 'View live product',
  },
  {
    slug: 'sne-platform',
    name: 'SNE Platform',
    category: 'B2B sourcing platform',
    description: 'B2B sourcing platform for rural and semi-urban India.',
    link: null,
    linkLabel: 'No public link yet',
  },
];
