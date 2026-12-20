export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Product Manager',
    company: 'Geta AI Labs',
    location: 'Pune, India',
    dates: 'Sep 2025 — Present',
    points: [
      'Set requirements and roadmap priorities for 6+ AI modules across web, WhatsApp, voice agents, and workflow automation, written up in 16+ PRDs.',
      'Coordinate a team of seven that has shipped 15+ features and cut feature turnaround by 58%.',
      'Prototype working interfaces in Claude Code before engineering handoff, cutting prototyping time by 40%.',
      'Use CRM metrics, customer feedback, and API data to prioritize work, contributing to an 18% rise in feature adoption.',
      'Map 10+ AI agent and WhatsApp workflows in Miro to catch integration gaps before build.',
      'Work across 15+ integrations, covering REST APIs, webhooks, delivery tracking, and retries, to define requirements and UAT scenarios.',
      'Review 100+ conversation transcripts and test 25+ message and bot-flow variants.',
      'Check integrations, permissions, and release risks with Postman, MongoDB, Playwright, and JMeter.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'LiaPlus AI',
    location: 'New Delhi, India',
    dates: 'Dec 2024 — Aug 2025',
    points: [
      'Owned the roadmap for a voice AI product in five languages, serving 15+ clients and 1,000+ calls a month.',
      'Converted 100+ support tickets and customer conversations into user stories and acceptance criteria.',
      'Contributed to the MeitY Mitra government launch (2025), which improved citizen query resolution by 60%.',
      'Ran surveys and interviews with 90+ users, lifting NPS 58% within 45 days.',
      'Managed UAT across 80+ test cases and met agreed go-live dates.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'Synoriq',
    location: 'Jaipur, India',
    dates: 'May 2022 — Dec 2024',
    points: [
      'Deployed LMS and LOS lending platforms for 5+ NBFC clients.',
      'Wrote BRDs and specs that cut development rework by 60%.',
      'Ran discovery with 18+ clients and prospects and studied around 20 competitors to set roadmap priorities.',
      'Coordinated UAT, defect triage, and compliance-sensitive releases for client rollouts.',
      'Held client CSAT at 92% or higher and won the On-Time LMS Delivery Award, 2023.',
    ],
  },
];
