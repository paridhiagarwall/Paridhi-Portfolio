export interface SkillEvidence {
  title: string;
  where: string;
  text: string;
  tags: string[];
  /** A headline number, or a product screenshot. Every number also appears in content/experience.ts or About. */
  visual: { stat: string; label: string } | { image: string; alt: string };
  link?: { href: string; label: string };
}

export interface CapabilityDimension {
  id: string;
  title: string;
  summary: string;
  paint: string;
  evidence: SkillEvidence[];
}

export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, prioritization, competitive research, roadmap planning, MVP definition, PRDs and BRDs.',
    paint: '#24405c',
    evidence: [],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    summary: 'Conversational AI, AI agents, LLM-based solutions, prompt engineering and intelligent automation.',
    paint: '#6d2f38',
    evidence: [],
  },
  {
    id: 'data-decision-science',
    title: 'Data and Decision Science',
    summary: 'Product analytics, SQL, Power BI, Excel and analytical decision-making.',
    paint: '#59694a',
    evidence: [],
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary: 'Agile, stakeholder alignment, user stories, acceptance criteria, Jira, Confluence, delivery management.',
    paint: '#a5642c',
    evidence: [],
  },
  {
    id: 'technical-fluency',
    title: 'Technical Fluency',
    summary: 'APIs, integrations, Postman, GitHub, Playwright, Claude Code and rapid prototyping.',
    paint: '#4b4a63',
    evidence: [],
  },
];
