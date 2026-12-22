export interface SkillEvidence {
  title: string;
  where: string;
  text: string;
  tags: string[];
  /** A headline number. Every number must also appear in the resume PDF. */
  visual: { stat: string; label: string };
}

export interface CapabilityDimension {
  id: string;
  title: string;
  summary: string;
  paint: string;
  evidence: SkillEvidence[];
}

// No company names here: each door explains the kind of work. The Story section names the companies.
// Every number appears once across this file and content/experience.ts, and must be in the resume PDF.
export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, competitive analysis, roadmapping, prioritization, MVP scoping, PRDs, BRDs, and user stories.',
    paint: '#24405c',
    evidence: [
      {
        title: 'Requirements engineers can build from',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I turn what e-commerce and education customers need into PRDs and 50+ user stories, so engineering starts from clear scope.',
        tags: ['PRDs', 'User stories', 'MVP scoping'],
        visual: { stat: '16+', label: 'PRDs written' },
      },
      {
        title: 'Discovery before the roadmap',
        where: 'Digital lending platform, 2022 to 2024',
        text: 'I ran discovery with clients and prospects and analyzed around 20 competitors. What I found set the roadmap priorities.',
        tags: ['Product discovery', 'Competitive analysis'],
        visual: { stat: '18+', label: 'clients and prospects' },
      },
      {
        title: 'Gaps found before the build',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I map end-to-end conversational and automation workflows in Miro, including agent handoffs and WhatsApp journeys, so gaps show up before implementation.',
        tags: ['Miro', 'Workflow mapping'],
        visual: { stat: '10+', label: 'workflows mapped' },
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    summary:
      'Conversational AI, voice agents, LLM workflows, prompt engineering, AI knowledge bases, MCP, and workflow automation.',
    paint: '#6d2f38',
    evidence: [
      {
        title: 'Agents that sound right',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I read real AI-agent conversations to find where they go wrong, then fix them with better knowledge bases and n8n and MCP automations.',
        tags: ['Knowledge bases', 'n8n', 'MCP'],
        visual: { stat: '120+', label: 'transcripts reviewed' },
      },
      {
        title: 'Voice agents for lending and banking',
        where: 'Voice AI platform, 2024 to 2025',
        text: 'I wrote the specs for voice agents, a flow builder, and analytics, built for BFSI use cases.',
        tags: ['Voice AI', 'Multilingual', 'BFSI'],
        visual: { stat: '5', label: 'languages' },
      },
      {
        title: 'MeitY Mitra launch',
        where: 'Government voice assistant, 2025',
        text: 'I supported the launch of a citizen-facing voice assistant for the Ministry of Electronics and IT. Citizen query resolution improved by 60%.',
        tags: ['Government', 'Voice AI'],
        visual: { stat: '60%', label: 'better query resolution' },
      },
    ],
  },
  {
    id: 'data-decision-science',
    title: 'Data and Decision Science',
    summary: 'Product analytics, KPIs and OKRs, A/B testing, SQL (PostgreSQL), MongoDB, and Power BI.',
    paint: '#59694a',
    evidence: [
      {
        title: 'Numbers in one place',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I built Power BI dashboards that bring CRM metrics, customer feedback, and API data together.',
        tags: ['Product analytics', 'Power BI'],
        visual: { stat: '8+', label: 'dashboards built' },
      },
      {
        title: 'Testing message variants',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I set KPIs and OKRs for each module, then A/B test message and bot-flow variants against them.',
        tags: ['A/B testing', 'KPIs', 'OKRs'],
        visual: { stat: '25+', label: 'variants tested' },
      },
      {
        title: 'Feedback into a backlog',
        where: 'Voice AI platform, 2024 to 2025',
        text: 'I synthesized 100+ support tickets, plus interviews and surveys with 90+ users, into backlog items and voice-flow improvements.',
        tags: ['User research', 'Surveys', 'Backlog'],
        visual: { stat: '32+', label: 'backlog items' },
      },
    ],
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary:
      'Agile and Scrum, sprint planning, stakeholder management, cross-functional collaboration, UAT, release readiness, Jira, and Confluence.',
    paint: '#a5642c',
    evidence: [
      {
        title: 'A team that ships faster',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I work with engineering on MVP scope, sprint priorities, and release readiness.',
        tags: ['Sprint planning', 'Release readiness'],
        visual: { stat: '58%', label: 'faster feature turnaround' },
      },
      {
        title: 'UAT that held the dates',
        where: 'Voice AI platform, 2024 to 2025',
        text: 'I managed UAT across 22+ product updates and met every agreed go-live date.',
        tags: ['UAT', 'Go-live'],
        visual: { stat: '80+', label: 'test cases' },
      },
      {
        title: 'Clean releases, happy clients',
        where: 'Digital lending platform, 2022 to 2024',
        text: 'I coordinated UAT, defect triage, and compliance-sensitive releases such as NPA and regulatory reporting, and kept client CSAT at 92% or higher.',
        tags: ['Defect triage', 'Compliance', 'CSAT'],
        visual: { stat: '0', label: 'critical defects at go-live' },
      },
    ],
  },
  {
    id: 'technical-fluency',
    title: 'Technical Fluency',
    summary:
      'REST APIs, WhatsApp Business API, webhooks, JSON, system integration, Playwright, JMeter, RBAC, and DPDP compliance.',
    paint: '#4b4a63',
    evidence: [
      {
        title: 'Prototypes before handoff',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I build working interfaces in Claude Code before engineering starts, so the team reacts to something real.',
        tags: ['Claude Code', 'Prototyping'],
        visual: { stat: '40%', label: 'less prototyping time' },
      },
      {
        title: 'Integrations, spelled out',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I detail the logic and edge cases for REST APIs, webhooks, and storefront and CRM connectors.',
        tags: ['REST APIs', 'Webhooks', 'CRM'],
        visual: { stat: '14+', label: 'integrations' },
      },
      {
        title: 'Who sees what',
        where: 'AI agents and lending platforms',
        text: 'For WhatsApp and voice agents, I define DPDP-aligned consent and data-handling rules. On a lending platform, I specified RBAC and audit controls so each role saw only what it needed.',
        tags: ['DPDP', 'RBAC', 'Audit'],
        visual: { stat: 'DPDP', label: 'consent and data rules' },
      },
      {
        title: 'Testing before release',
        where: 'Agentic AI platform, 2025 to present',
        text: 'I validate releases with Postman, Playwright with TypeScript, and JMeter load tests, and inspect MongoDB read-only.',
        tags: ['Postman', 'Playwright', 'MongoDB'],
        visual: { stat: 'JMeter', label: 'load testing' },
      },
    ],
  },
];
