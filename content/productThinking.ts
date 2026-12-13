export interface ProductThinkingStage {
  stage: string;
  title: string;
  description: string;
}

export const productThinkingStages: ProductThinkingStage[] = [
  {
    stage: 'Observe',
    title: 'Start with what is actually happening',
    description: 'User behaviour, support tickets, competitive gaps, team friction — before any solution.',
  },
  {
    stage: 'Discover',
    title: 'Turn signal into a defined problem',
    description: 'Discovery calls, data review, and prioritisation against what the business can realistically ship.',
  },
  {
    stage: 'Strategise',
    title: 'Write the PRD, scope the MVP',
    description: 'Decide what is in, what is out, and why — in writing, before engineering starts.',
  },
  {
    stage: 'Build',
    title: 'Prototype fast, then build for real',
    description: 'AI tools for rapid prototyping, then sprint-by-sprint delivery with engineering.',
  },
  {
    stage: 'Evolve',
    title: 'Ship, measure, listen, go again',
    description: 'Nothing stays static once it is live. The next iteration starts the day it ships.',
  },
];
