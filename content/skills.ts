export interface SkillEvidence {
  title: string;
  where: string;
  text: string;
  tags: string[];
  /** A headline number, or a product screenshot. Every number must also appear in the resume PDF. */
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

const SIGNALPROMPT = { image: '/images/work/signalprompt.png', alt: 'SignalPrompt home screen' };
const SIGNALPROMPT_LINK = { href: 'https://signal-prompt.vercel.app/', label: 'View live product' };

// Each number appears in one door only. Every number must also appear in the resume PDF.
export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, competitive analysis, roadmapping, prioritization, MVP scoping, PRDs, BRDs, and user stories.',
    paint: '#24405c',
    evidence: [
      {
        title: 'Requirements for an agentic platform',
        where: 'Geta AI Labs, 2025 to present',
        text: "I drive requirements and the roadmap for 6+ modules of Geta's agentic AI engagement platform, turning what e-commerce and education customers need into PRDs and 50+ user stories.",
        tags: ['PRDs', 'Roadmap', 'E-commerce', 'Education'],
        visual: { stat: '16+', label: 'PRDs written' },
      },
      {
        title: 'Tickets into a backlog',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I read through 100+ support tickets and the answers from user interviews and surveys, then turned them into backlog items and voice-flow fixes the team could build.',
        tags: ['Backlog', 'User research'],
        visual: { stat: '32+', label: 'backlog items' },
      },
      {
        title: 'Loan workflows on paper',
        where: 'Synoriq, 2022 to 2024',
        text: 'I wrote KYC, eSign, eNACH, bureau checks, and underwriting rules into 24+ BRDs and 40+ user stories. Engineering had to redo far less.',
        tags: ['BRDs', 'Lending', 'User stories'],
        visual: { stat: '45%', label: 'less development rework' },
      },
      {
        title: 'Deciding what free means',
        where: 'SignalPrompt, my own product',
        text: 'Free users get 3 source attachments per prompt and 6 of 15 categories. The server enforces both, because each one costs real AI spend. Users who bring their own API key are never rationed.',
        tags: ['Pricing', 'Plan limits', 'Trade-offs'],
        visual: SIGNALPROMPT,
        link: SIGNALPROMPT_LINK,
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
        title: 'SignalPrompt',
        where: 'My own product, live',
        text: 'Voice notes, transcripts, screenshots, and rough ideas go in. A prompt matched to the AI model you will run it on comes out.',
        tags: ['Prompt engineering', 'LLMs', 'SaaS'],
        visual: SIGNALPROMPT,
        link: SIGNALPROMPT_LINK,
      },
      {
        title: 'Agents that sound right',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I read real AI-agent conversations to find where they go wrong, then fix them with better knowledge bases and n8n and MCP automations.',
        tags: ['Knowledge bases', 'n8n', 'MCP'],
        visual: { stat: '120+', label: 'transcripts reviewed' },
      },
      {
        title: 'Voice AI in five languages',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I owned the roadmap and specs for a multilingual voice AI platform with agents, a flow builder, and analytics. It served 17+ BFSI clients.',
        tags: ['Voice AI', 'Multilingual', 'BFSI'],
        visual: { stat: '10,000+', label: 'calls a month' },
      },
      {
        title: 'MeitY Mitra launch',
        where: 'LiaPlus AI, 2025',
        text: 'I supported the launch of a citizen-facing voice assistant for the Ministry of Electronics and IT. Citizen query resolution improved by 60%.',
        tags: ['Government', 'Voice AI'],
        visual: { stat: '60%', label: 'better query resolution' },
      },
      {
        title: 'Converse.ai',
        where: 'Design mockup, not a built product',
        text: 'A mockup of a platform for deploying and managing support agents across WhatsApp and other messaging channels.',
        tags: ['Mockup', 'AI agents'],
        visual: { image: '/images/work/converse.png', alt: 'Converse.ai mockup sign-in screen' },
        link: { href: 'https://converseai-vercelapp.vercel.app/', label: 'View mockup' },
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
        title: 'Data that picks the next feature',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I weigh CRM metrics, customer feedback, and API data to decide what to improve next, and built 8+ Power BI dashboards to keep it visible.',
        tags: ['Product analytics', 'Power BI'],
        visual: { stat: '18%', label: 'rise in feature adoption' },
      },
      {
        title: 'Feedback that moved NPS',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I ran interviews and surveys with 90+ users and fed what they said back into the voice flows.',
        tags: ['Surveys', 'Interviews', 'NPS'],
        visual: { stat: '36 to 62', label: 'NPS within 45 days' },
      },
      {
        title: 'Research that set priorities',
        where: 'Synoriq, 2022 to 2024',
        text: 'I ran discovery with clients and prospects and studied around 20 competitors. What I found set the roadmap.',
        tags: ['Competitor analysis', 'Client discovery'],
        visual: { stat: '18+', label: 'clients and prospects' },
      },
      {
        title: 'Testing message variants',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I set KPIs and OKRs for each module, then A/B test message and bot-flow variants against them.',
        tags: ['A/B testing', 'KPIs', 'OKRs'],
        visual: { stat: '25+', label: 'variants tested' },
      },
    ],
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary: 'Agile and Scrum, stakeholder management, UAT, release readiness, Jira, and Confluence.',
    paint: '#a5642c',
    evidence: [
      {
        title: 'A team that ships faster',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I lead a team of seven with engineering on MVP scope, sprint priorities, and release readiness. We have shipped 15+ features.',
        tags: ['Sprint planning', 'Release readiness'],
        visual: { stat: '58%', label: 'faster feature turnaround' },
      },
      {
        title: 'Lending features for NBFCs',
        where: 'Synoriq, 2022 to 2024',
        text: 'I delivered client features across loan origination, loan management, and collections for 5+ NBFC clients, and won the On-Time LMS Delivery Award in 2023.',
        tags: ['LOS', 'LMS', 'Collections'],
        visual: { stat: '30+', label: 'client features' },
      },
      {
        title: 'UAT that held the dates',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I managed UAT across 22+ product updates and met every agreed go-live date.',
        tags: ['UAT', 'Go-live'],
        visual: { stat: '80+', label: 'test cases' },
      },
      {
        title: 'Clean releases, happy clients',
        where: 'Synoriq, 2022 to 2024',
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
      'REST APIs, WhatsApp Business API, webhooks, Postman, Playwright, JMeter, GitHub, and prototyping in Claude Code and Figma.',
    paint: '#4b4a63',
    evidence: [
      {
        title: 'SignalPrompt, built alone',
        where: 'My own product, live',
        text: 'Product decisions, frontend, backend, billing, and the quota model are all mine. Monthly and annual plans renew through Razorpay Subscriptions.',
        tags: ['Next.js', 'TypeScript', 'Razorpay'],
        visual: SIGNALPROMPT,
        link: SIGNALPROMPT_LINK,
      },
      {
        title: 'Prototypes before handoff',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I build working interfaces in Claude Code before engineering starts, so the team reacts to something real.',
        tags: ['Claude Code', 'Prototyping'],
        visual: { stat: '40%', label: 'less prototyping time' },
      },
      {
        title: 'Workflows mapped first',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I map conversational and automation workflows in Miro, including agent handoffs and WhatsApp journeys, to catch gaps before anyone builds.',
        tags: ['Miro', 'AI agents', 'WhatsApp'],
        visual: { stat: '10+', label: 'workflows mapped' },
      },
      {
        title: 'Integrations, spelled out',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I detail the logic and edge cases for REST APIs, webhooks, and storefront and CRM connectors.',
        tags: ['REST APIs', 'Webhooks', 'CRM'],
        visual: { stat: '14+', label: 'integrations' },
      },
      {
        title: 'Who sees what',
        where: 'Geta AI Labs and Synoriq',
        text: 'At Geta I define DPDP-aligned consent and data-handling rules for WhatsApp and voice agents. At Synoriq I specified RBAC and audit controls so each role saw only what it needed.',
        tags: ['DPDP', 'RBAC', 'Audit'],
        visual: { stat: 'DPDP', label: 'consent and data rules' },
      },
      {
        title: 'Testing before release',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I validate releases with Postman, Playwright with TypeScript, and JMeter load tests, and inspect MongoDB read-only.',
        tags: ['Postman', 'Playwright', 'MongoDB'],
        visual: { stat: 'JMeter', label: 'load testing' },
      },
    ],
  },
];
