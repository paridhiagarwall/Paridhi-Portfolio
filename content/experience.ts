export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
}

// Mirrors the Work Experience section of public/Paridhi_Agarwal_Resume.pdf. Change both together.
export const experience: ExperienceEntry[] = [
  {
    role: 'Product Manager',
    company: 'Geta AI Labs',
    location: 'Pune, India',
    dates: 'Sep 2025 — Present',
    points: [
      "Drive requirements and roadmap for 6+ modules of Geta's agentic AI engagement platform across web, WhatsApp, voice agents, journeys, and CRM.",
      'Translate e-commerce and education customer needs into 16+ PRDs and 50+ user stories.',
      'Lead a 7-member team with engineering on MVP scope, sprint priorities, and release readiness, shipping 15+ features and cutting turnaround time by 58%.',
      'Analyze CRM metrics, customer feedback, and API data to prioritize enhancements, driving an 18% rise in feature adoption. Built 8+ Power BI dashboards.',
      'Prototype working interfaces with Claude Code before engineering handoff, shortening prototyping time by 40%.',
      'Map 10+ end-to-end conversational and automation workflows in Miro, including agent handoffs and WhatsApp journeys, surfacing gaps before implementation.',
      'Work across 14+ integrations, including REST APIs, webhooks, storefront and CRM connectors, to detail integration logic and edge cases.',
      'Refine AI-agent conversations by reviewing 120+ transcripts, and build AI knowledge bases plus n8n and MCP automations.',
      'Set KPIs and OKRs for each module and A/B test 25+ message and bot-flow variants.',
      'Define DPDP-aligned consent and data-handling rules for WhatsApp messaging and voice agents.',
      'Validate releases with Postman, Playwright with TypeScript, and JMeter load tests, and inspect MongoDB read-only.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'LiaPlus AI',
    location: 'New Delhi, India',
    dates: 'Dec 2024 — Aug 2025',
    points: [
      'Owned the roadmap and specs for a multilingual voice AI platform with agents, a flow builder, and analytics.',
      'Served 17+ clients and 10,000+ calls a month across five languages for BFSI use cases.',
      'Synthesized 100+ support tickets, plus interviews and surveys with 90+ users, into 32+ backlog items and voice-flow improvements, raising NPS from 36 to 62 within 45 days.',
      'Supported the 2025 MeitY Mitra government launch, which improved citizen query resolution by 60%.',
      'Managed UAT scope covering 80+ test cases across 22+ product updates, meeting agreed go-live dates.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'Synoriq',
    location: 'Jaipur, India',
    dates: 'May 2022 — Dec 2024',
    points: [
      "Delivered 30+ client features on Synoriq's lending platform (LOS, LMS, Collections) for 5+ NBFC clients.",
      'Converted loan workflows such as KYC, eSign, eNACH, bureau checks, and underwriting rules into 24+ BRDs and 40+ user stories, reducing development rework by 45%.',
      'Specified RBAC and audit controls so each user role saw only what it needed.',
      'Ran discovery with 18+ clients and prospects and analyzed around 20 competitors to inform roadmap priorities.',
      'Coordinated UAT, defect triage, and compliance-sensitive releases such as NPA and regulatory reporting, with zero critical defects at go-live.',
      'Maintained client CSAT at 92%+.',
    ],
  },
];
