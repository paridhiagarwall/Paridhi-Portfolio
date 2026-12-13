export interface CapabilityDimension {
  id: string;
  title: string;
  summary: string;
}

export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, prioritization, competitive research, roadmap planning, MVP definition, PRDs and BRDs.',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    summary: 'Conversational AI, AI agents, LLM-based solutions, prompt engineering and intelligent automation.',
  },
  {
    id: 'data-decision-science',
    title: 'Data and Decision Science',
    summary: 'Product analytics, SQL, Power BI, Excel and analytical decision-making.',
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary: 'Agile, stakeholder alignment, user stories, acceptance criteria, Jira, Confluence, delivery management.',
  },
  {
    id: 'technical-fluency',
    title: 'Technical Fluency',
    summary: 'APIs, integrations, Postman, GitHub, Playwright, Claude Code and rapid prototyping.',
  },
];
