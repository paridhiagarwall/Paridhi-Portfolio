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
      'Write PRDs and user stories for 6+ AI product modules spanning Web, WhatsApp, Voice Agents and automation.',
      'Lead requirements discovery across teams for 10+ AI features, boosting delivery predictability by 20%.',
      'Manage a team of seven, assigning module ownership and sprint scope for each release.',
      'Take 15+ features from mockup and wireframe to release, working with engineering through build and validation.',
      'Use Claude Code, Codex and other AI coding tools to turn requirements into working interfaces, cutting prototyping time by 40%.',
      'Build 6+ Power BI dashboards and success metrics that guide roadmap decisions.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'LiaPlus AI',
    location: 'New Delhi, India',
    dates: 'Dec 2024 — Aug 2025',
    points: [
      'Owned product vision and roadmap for a multilingual AI Voice solution spanning five languages for enterprise clients.',
      'Converted 100+ support tickets and customer conversations into user stories and acceptance criteria.',
      'Contributed to the MeitY Mitra launch (2025), improving citizen query resolution by 60%.',
      'Collected user feedback through surveys and interviews, lifting NPS by 58% within 45 days.',
    ],
  },
  {
    role: 'Associate Product Manager',
    company: 'Synoriq',
    location: 'Jaipur, India',
    dates: 'May 2022 — Dec 2024',
    points: [
      'Managed implementation of lending platforms (LMS and LOS) for 5+ enterprise clients.',
      'Wrote BRDs, product specs and user stories that cut development rework by 60%.',
      'Ran client discovery and competitive analysis, driving a 57% KPI improvement.',
      'Held CSAT at 92%+ across clients; won the On-time LMS Delivery Award, 2023.',
    ],
  },
];
