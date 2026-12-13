export interface MockupEntry {
  name: string;
  category: string;
  description: string;
  link: string;
  linkLabel: string;
}

/**
 * A visual mockup, not a built project — shown with its own badge and no
 * case-study link.
 */
export const mockups: MockupEntry[] = [
  {
    name: 'Converse.ai',
    category: 'Intelligent agent platform',
    description:
      'A mockup for an AI agent platform: deploying and managing conversational agents across WhatsApp and other messaging channels to automate customer support.',
    link: 'https://converseai-vercelapp.vercel.app/',
    linkLabel: 'View mockup',
  },
];
