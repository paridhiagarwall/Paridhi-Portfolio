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

export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, roadmaps, prioritization, MVP definition, competitor research, PRDs and BRDs.',
    paint: '#24405c',
    evidence: [
      {
        title: 'Requirements for AI modules',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I set requirements and roadmap priorities for AI modules across web, WhatsApp, voice, and workflow automation, and turn customer needs into PRDs, user stories, and acceptance criteria.',
        tags: ['PRDs', 'Requirements', 'Roadmap'],
        visual: { stat: '16+', label: 'PRDs for 6+ AI modules' },
      },
      {
        title: 'Tickets into user stories',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I turned support tickets and customer conversations into user stories with acceptance criteria that engineering could build from.',
        tags: ['User stories', 'Acceptance criteria'],
        visual: { stat: '100+', label: 'tickets and conversations' },
      },
      {
        title: 'Specs that cut rework',
        where: 'Synoriq, 2022 to 2024',
        text: 'I wrote the BRDs and specs for lending platforms. Development rework dropped by 60%.',
        tags: ['BRDs', 'Product specs', 'Lending'],
        visual: { stat: '60%', label: 'less development rework' },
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
    summary: 'Conversational AI, voice agents, LLM workflows, prompt engineering, AI knowledge bases, MCP and n8n automation.',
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
        title: 'Agents on three channels',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I scope AI agents for web, WhatsApp, and voice, and map each workflow in Miro to catch integration gaps before build.',
        tags: ['Web', 'WhatsApp', 'Voice agents'],
        visual: { stat: '3', label: 'channels' },
      },
      {
        title: 'Voice AI in five languages',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I owned the roadmap for a multilingual voice product for BFSI use cases. It served 15+ clients and handled 1,000+ calls a month.',
        tags: ['Voice AI', 'Multilingual', 'BFSI'],
        visual: { stat: '5', label: 'languages' },
      },
      {
        title: 'MeitY Mitra launch',
        where: 'LiaPlus AI, 2025',
        text: 'I contributed to the launch of a citizen-facing voice assistant for the Ministry of Electronics and IT. Citizen query resolution improved by 60%.',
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
    summary: 'Product analytics, KPI dashboards, A/B testing, SQL, PostgreSQL, MongoDB and Power BI.',
    paint: '#59694a',
    evidence: [
      {
        title: 'Dashboards the team uses',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I built 6+ Power BI dashboards that show product and delivery progress.',
        tags: ['Power BI', 'Dashboards'],
        visual: { stat: '6+', label: 'Power BI dashboards' },
      },
      {
        title: 'Feedback that moved NPS',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I ran surveys and interviews with 90+ users and fed the answers back into the product. NPS rose 58% within 45 days.',
        tags: ['Surveys', 'Interviews', 'NPS'],
        visual: { stat: '58%', label: 'NPS lift in 45 days' },
      },
      {
        title: 'Research that set priorities',
        where: 'Synoriq, 2022 to 2024',
        text: 'I ran discovery with 18+ clients and prospects and studied around 20 competitors. The findings set roadmap priorities and rollout decisions.',
        tags: ['Competitor analysis', 'Client discovery'],
        visual: { stat: '18+', label: 'clients and prospects' },
      },
      {
        title: 'Testing message variants',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I review conversation transcripts and test message and bot-flow variants to find what works.',
        tags: ['A/B testing', 'Chatbots', 'WhatsApp'],
        visual: { stat: '25+', label: 'variants tested' },
      },
    ],
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary: 'Agile and Scrum, user stories, acceptance criteria, UAT, release readiness, Jira and Confluence.',
    paint: '#a5642c',
    evidence: [
      {
        title: 'Wireframe to production',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I take features from wireframe to production and work with engineering through build and validation.',
        tags: ['Wireframes', 'Validation', 'Release'],
        visual: { stat: '15+', label: 'features shipped' },
      },
      {
        title: 'Leading the team',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I coordinate a team of seven and work with engineering on sprint priorities, scope, and release readiness.',
        tags: ['Sprint planning', 'Release readiness'],
        visual: { stat: '7', label: 'people on the team' },
      },
      {
        title: 'Lending platforms, on time',
        where: 'Synoriq, 2022 to 2024',
        text: 'I deployed LMS and LOS platforms for NBFC clients and won the On-Time LMS Delivery Award in 2023.',
        tags: ['LMS', 'LOS', 'UAT'],
        visual: { stat: '5+', label: 'NBFC clients' },
      },
      {
        title: 'Clients who stayed happy',
        where: 'Synoriq, 2022 to 2024',
        text: 'I kept client satisfaction at 92% or higher across client rollouts.',
        tags: ['CSAT', 'Client management'],
        visual: { stat: '92%+', label: 'client CSAT' },
      },
    ],
  },
  {
    id: 'technical-fluency',
    title: 'Technical Fluency',
    summary: 'REST APIs, webhooks, Postman, Playwright, JMeter, GitHub, and rapid prototyping with Claude Code and Figma.',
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
        text: 'I build working prototypes in Claude Code before engineering handoff. Prototyping time fell by 40%.',
        tags: ['Claude Code', 'Prototyping'],
        visual: { stat: '40%', label: 'less prototyping time' },
      },
      {
        title: 'Workflows mapped first',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I map AI agent and WhatsApp workflows before build, which catches integration and exception-handling gaps early.',
        tags: ['Miro', 'AI agents'],
        visual: { stat: '10+', label: 'workflows mapped' },
      },
      {
        title: 'Integrations, spelled out',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I work across REST APIs, webhook messaging, delivery tracking, and retries to define requirements and UAT scenarios.',
        tags: ['REST APIs', 'Webhooks', 'UAT'],
        visual: { stat: '15+', label: 'integrations' },
      },
      {
        title: 'Testing before release',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I check integration behavior, permissions, and release risks with Postman, MongoDB, Playwright, and JMeter load tests on webhooks.',
        tags: ['Postman', 'Playwright', 'MongoDB'],
        visual: { stat: 'JMeter', label: 'webhook load testing' },
      },
    ],
  },
];
