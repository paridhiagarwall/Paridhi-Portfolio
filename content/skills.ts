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
      'Product discovery, prioritization, competitive research, roadmap planning, MVP definition, PRDs and BRDs.',
    paint: '#24405c',
    evidence: [
      {
        title: 'Six modules, six PRDs',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I write the PRDs for AI modules across web, WhatsApp, and voice, for clients in education, e-commerce, healthcare, and BFSI.',
        tags: ['PRDs', 'Requirements', 'Roadmap'],
        visual: { stat: '6', label: 'AI product modules' },
      },
      {
        title: 'Tickets into user stories',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I turned support tickets and customer calls into user stories with acceptance criteria that engineering could build from.',
        tags: ['User stories', 'Acceptance criteria'],
        visual: { stat: '100+', label: 'tickets and calls' },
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
        title: 'Agents on three channels',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I scope AI agents for web, WhatsApp, and voice, and map each workflow in Miro to catch architecture gaps before build.',
        tags: ['Web', 'WhatsApp', 'Voice agents'],
        visual: { stat: '3', label: 'channels' },
      },
      {
        title: 'Voice AI in five languages',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I owned the roadmap for a multilingual voice product for BFSI clients and tried script and call-flow variants to improve calls.',
        tags: ['Voice AI', 'Multilingual', 'BFSI'],
        visual: { stat: '5', label: 'languages' },
      },
      {
        title: 'MeitY Mitra launch',
        where: 'LiaPlus AI, 2025',
        text: 'I contributed to the launch of a citizen-facing voice assistant for the Ministry of Electronics and IT. Query resolution time fell by 60%.',
        tags: ['Government', 'Voice AI'],
        visual: { stat: '60%', label: 'less query resolution time' },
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
        title: 'Dashboards the team uses',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I build the dashboards my team uses to track feature delivery and product health.',
        tags: ['Dashboards', 'Product health'],
        visual: { stat: 'Power BI', label: 'delivery and product health' },
      },
      {
        title: 'Feedback that moved NPS',
        where: 'LiaPlus AI, 2024 to 2025',
        text: 'I ran user surveys and interviews and fed the answers back into the product. NPS rose 58% within 45 days.',
        tags: ['Surveys', 'Interviews', 'NPS'],
        visual: { stat: '58%', label: 'NPS lift in 45 days' },
      },
      {
        title: 'Research that set priorities',
        where: 'Synoriq, 2022 to 2024',
        text: 'I ran client discovery and competitor analysis for lending products. The findings shaped roadmap priorities that improved KPIs by 57%.',
        tags: ['Competitor analysis', 'Client discovery'],
        visual: { stat: '57%', label: 'KPI improvement' },
      },
      {
        title: 'Testing message variants',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I run A/B tests on chatbot flows and on WhatsApp and email templates.',
        tags: ['A/B testing', 'Chatbots', 'WhatsApp'],
        visual: { stat: 'A/B', label: 'message and flow tests' },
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
        title: 'Wireframe to production',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I take features from wireframe to production and work with engineering through build and validation.',
        tags: ['Wireframes', 'Validation', 'Release'],
        visual: { stat: '15+', label: 'features shipped' },
      },
      {
        title: 'Leading the team',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I manage a team of seven and split module ownership for each release.',
        tags: ['Sprint planning', 'Module ownership'],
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
        text: 'I kept client satisfaction above 92% across client rollouts.',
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
        title: 'Prototypes before handoff',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I build feature prototypes in Claude Code before engineering handoff, which cuts iteration time.',
        tags: ['Claude Code', 'Prototyping'],
        visual: { stat: 'Claude Code', label: 'prototypes before handoff' },
      },
      {
        title: 'Workflows mapped first',
        where: 'Geta.ai Labs, 2025 to present',
        text: 'I map AI agent and WhatsApp workflows before build, which catches architecture gaps early.',
        tags: ['Workflow mapping', 'AI agents'],
        visual: { stat: 'Miro', label: 'workflow maps' },
      },
    ],
  },
];
