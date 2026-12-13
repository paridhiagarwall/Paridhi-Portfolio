export interface MockupEntry {
  name: string;
  category: string;
  description: string;
  link: string;
  linkLabel: string;
}

/**
 * A visual mockup, not a built project — shown with its own badge and no
 * case-study link. Description drawn from the live page's own metadata
 * (title, meta description), not fabricated.
 */
export const mockups: MockupEntry[] = [
  {
    name: 'Converse.ai',
    category: 'Intelligent agent platform',
    description:
      'Build, deploy, and manage intelligent agents across all messaging channels. Automate customer conversations and scale support effortlessly.',
    link: 'https://converseai-vercelapp.vercel.app/',
    linkLabel: 'View mockup',
  },
];
