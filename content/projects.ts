export interface CaseStudyFields {
  problem: string | null;
  who: string | null;
  why: string | null;
  alternatives: string | null;
  prioritization: string | null;
  tradeoffs: string | null;
  contribution: string | null;
  validation: string | null;
  outcomes: string | null;
  learnings: string | null;
  improvements: string | null;
}

export interface ProjectEntry {
  slug: string;
  name: string;
  category: string;
  description: string;
  link: string | null;
  linkLabel: string;
  stack: string[];
  status: string;
  caseStudy: CaseStudyFields;
}

export const caseStudyQuestions: { key: keyof CaseStudyFields; label: string }[] = [
  { key: 'problem', label: 'The problem' },
  { key: 'who', label: 'Who it was for' },
  { key: 'why', label: 'Why this, why now' },
  { key: 'alternatives', label: 'Alternatives considered' },
  { key: 'prioritization', label: 'How scope was prioritised' },
  { key: 'tradeoffs', label: 'Trade-offs made' },
  { key: 'contribution', label: 'My contribution' },
  { key: 'validation', label: 'How it was validated' },
  { key: 'outcomes', label: 'Outcomes' },
  { key: 'learnings', label: 'What I learned' },
  { key: 'improvements', label: 'What I would improve' },
];

/**
 * Only projects Paridhi explicitly cleared for public display.
 * product-discovery-lab and Documents-Documentation are internal
 * employer work product and must never be added here.
 *
 * caseStudy fields are left `null` ("pending") wherever I don't have a
 * verified answer from Paridhi — never fabricated. She fills these in
 * with her own account before the page is considered done.
 */
export const projects: ProjectEntry[] = [
  {
    slug: 'signalprompt',
    name: 'SignalPrompt',
    category: 'Full-stack, live product',
    description: 'AI SaaS platform. Frontend and backend fully built, with recurring billing live.',
    link: 'https://signal-prompt.vercel.app/',
    linkLabel: 'View live product',
    stack: ['Next.js', 'TypeScript', 'Subscription billing'],
    status: 'Live, recurring billing shipped',
    caseStudy: {
      problem: null,
      who: null,
      why: null,
      alternatives: null,
      prioritization: null,
      tradeoffs: null,
      contribution: 'Built and shipped end-to-end, alone — product decisions, frontend, backend and billing.',
      validation: null,
      outcomes: null,
      learnings: null,
      improvements: null,
    },
  },
  {
    slug: 'sne-platform',
    name: 'SNE Platform',
    category: 'B2B sourcing platform',
    description: 'B2B sourcing platform for rural and semi-urban India.',
    link: null,
    linkLabel: 'No public link yet',
    stack: [],
    status: 'In active development',
    caseStudy: {
      problem: null,
      who: null,
      why: null,
      alternatives: null,
      prioritization: null,
      tradeoffs: null,
      contribution: null,
      validation: null,
      outcomes: null,
      learnings: null,
      improvements: null,
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug) ?? null;
}
