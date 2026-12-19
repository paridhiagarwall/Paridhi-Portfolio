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

const SIGNALPROMPT = { image: '/images/work/signalprompt.png', alt: 'SignalPrompt home screen' };
const SIGNALPROMPT_LINK = { href: 'https://signal-prompt.vercel.app/', label: 'View live product' };

export const capabilities: CapabilityDimension[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy',
    summary:
      'Product discovery, prioritization, competitive research, roadmap planning, MVP definition, PRDs and BRDs.',
    paint: '#24405c',
    evidence: [
      {
        title: 'Discovery before delivery',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I lead requirements discovery across teams for 10+ AI features. Clearer scope made delivery 20% more predictable.',
        tags: ['Discovery', 'Requirements', 'Roadmap'],
        visual: { stat: '20%', label: 'more predictable delivery' },
      },
      {
        title: 'Tickets into user stories',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I read 100+ support tickets and customer conversations and turned them into user stories with acceptance criteria.',
        tags: ['User stories', 'Acceptance criteria'],
        visual: { stat: '100+', label: 'tickets and conversations' },
      },
      {
        title: 'Specs that stop rework',
        where: 'Synoriq, 2022 to 2024',
        text: 'I wrote the BRDs, product specs, and user stories for lending platforms. Development rework dropped by 60%.',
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
    summary: 'Conversational AI, AI agents, LLM-based solutions, prompt engineering and intelligent automation.',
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
        title: 'Agents on every channel',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I own PRDs, sprint scope, and delivery for AI modules across Web, WhatsApp, Voice Agents, and automation.',
        tags: ['Web', 'WhatsApp', 'Voice agents'],
        visual: { stat: '6+', label: 'AI product modules' },
      },
      {
        title: 'Voice AI in five languages',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I owned the product vision and roadmap for a multilingual voice product built for enterprise clients.',
        tags: ['Voice AI', 'Multilingual', 'Enterprise'],
        visual: { stat: '5', label: 'languages' },
      },
      {
        title: 'MeitY Mitra launch',
        where: 'LiaPlus AI, 2025',
        text: 'I contributed to the launch. Citizen query resolution improved by 60%.',
        tags: ['Public sector', 'Conversational AI'],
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
    summary: 'Product analytics, SQL, Power BI, Excel and analytical decision-making.',
    paint: '#59694a',
    evidence: [
      {
        title: 'Dashboards that steer the roadmap',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I build Power BI dashboards and define the success metrics behind roadmap decisions.',
        tags: ['Power BI', 'Success metrics'],
        visual: { stat: '6+', label: 'Power BI dashboards' },
      },
      {
        title: 'Feedback that moved NPS',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I ran user surveys and interviews and fed the answers back into the product. NPS rose 58% within 45 days.',
        tags: ['Surveys', 'Interviews', 'NPS'],
        visual: { stat: '58%', label: 'NPS lift in 45 days' },
      },
      {
        title: 'Research tied to a KPI',
        where: 'Synoriq, 2022 to 2024',
        text: 'I ran client discovery and competitive analysis for lending products. The work drove a 57% KPI improvement.',
        tags: ['Competitive analysis', 'Client discovery'],
        visual: { stat: '57%', label: 'KPI improvement' },
      },
    ],
  },
  {
    id: 'product-execution',
    title: 'Product Execution',
    summary: 'Agile, stakeholder alignment, user stories, acceptance criteria, Jira, Confluence, delivery management.',
    paint: '#a5642c',
    evidence: [
      {
        title: 'Wireframe to release',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I take features from mockup and wireframe to release, and work with engineering through build and validation.',
        tags: ['Wireframes', 'Validation', 'Release'],
        visual: { stat: '15+', label: 'features released' },
      },
      {
        title: 'Leading the team',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I lead a team of seven and own sprint scope and module delivery.',
        tags: ['Sprint planning', 'Module ownership'],
        visual: { stat: '7', label: 'people on the team' },
      },
      {
        title: 'Lending platforms, on time',
        where: 'Synoriq, 2022 to 2024',
        text: 'I managed LMS and LOS implementation for enterprise clients and won the On-time LMS Delivery Award in 2023.',
        tags: ['LMS', 'LOS', 'Enterprise'],
        visual: { stat: '5+', label: 'enterprise clients' },
      },
      {
        title: 'Clients who stayed happy',
        where: 'Synoriq, 2022 to 2024',
        text: 'I held client satisfaction at 92% or higher across clients.',
        tags: ['CSAT', 'Client management'],
        visual: { stat: '92%+', label: 'client CSAT' },
      },
    ],
  },
  {
    id: 'technical-fluency',
    title: 'Technical Fluency',
    summary: 'APIs, integrations, Postman, GitHub, Playwright, Claude Code and rapid prototyping.',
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
        title: 'Requirements into interfaces',
        where: 'Geta AI Labs, 2025 to present',
        text: 'I use Claude Code, Codex, and other AI coding tools to turn requirements into working interfaces.',
        tags: ['Claude Code', 'Codex'],
        visual: { stat: '40%', label: 'less prototyping time' },
      },
      {
        title: 'Prototypes before sprints',
        where: 'Geta AI Labs, 2025 to present',
        text: 'Rough specs become working prototypes before engineering starts a sprint, with n8n handling automation.',
        tags: ['n8n', 'Prototyping', 'Automation'],
        visual: { stat: '58%', label: 'faster feature turnaround' },
      },
    ],
  },
];
