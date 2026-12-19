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
    company: 'Geta.ai Labs',
    location: 'Pune, India',
    dates: 'Sep 2025 — Present',
    points: [
      'Write PRDs for 6 AI product modules across web, WhatsApp, and voice.',
      'Manage a team of seven, split module ownership each release, and have shipped 15+ features to production.',
      'Prototype features in Claude Code before engineering handoff, which cuts iteration time.',
      'Build the Power BI dashboards the team uses to track feature delivery and product health.',
      'Map AI agent and WhatsApp workflows in Miro to catch architecture gaps before build.',
      'Run A/B tests on chatbot flows and on WhatsApp and email templates.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'LiaPlus AI',
    location: 'New Delhi, India',
    dates: 'Dec 2024 — Sep 2025',
    points: [
      'Owned the roadmap for a voice AI product in five languages for BFSI clients.',
      'Converted 100+ support tickets and customer calls into user stories and acceptance criteria.',
      'Contributed to the MeitY Mitra government launch (2025), which cut citizen query resolution time by 60%.',
      'Ran user surveys and interviews, lifting NPS 58% within 45 days.',
      'Balanced UAT scope and timelines each cycle to meet agreed go-live dates.',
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
      'Ran client discovery and competitor analysis that shaped roadmap priorities and improved KPIs by 57%.',
      'Set up UAT and compliance workflows for client rollouts.',
      'Held CSAT above 92% across clients and won the On-Time LMS Delivery Award, 2023.',
    ],
  },
];
