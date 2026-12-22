export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  dates: string;
  /** Scope and the headline result only. The skill doors carry the rest of the resume's proof. */
  points: string[];
  award: { title: string; year: string; note: string };
}

// Drawn from public/Paridhi_Agarwal_Resume.pdf. Every number appears once across this file and content/skills.ts.
export const experience: ExperienceEntry[] = [
  {
    role: 'Product Manager',
    company: 'Geta AI Labs',
    location: 'Pune, India',
    dates: 'Sep 2025 — Present',
    points: [
      "Drive requirements and roadmap for 6+ modules of Geta's agentic AI engagement platform across web, WhatsApp, voice agents, journeys, and CRM.",
      'Raised feature adoption by 18% by prioritizing enhancements from CRM metrics, customer feedback, and API data.',
    ],
    award: {
      title: 'End-to-End Agentic AI Journeys',
      year: '2026',
      note: 'Took agentic AI journeys from mockup to release, built by domain category.',
    },
  },
  {
    role: 'Associate Product Manager',
    company: 'LiaPlus AI',
    location: 'New Delhi, India',
    dates: 'Dec 2024 — Aug 2025',
    points: [
      'Owned the roadmap and specs for a multilingual voice AI platform serving 17+ BFSI clients and 10,000+ calls a month.',
      'Raised NPS from 36 to 62 within 45 days through backlog items and voice-flow improvements drawn from user research.',
    ],
    award: {
      title: 'MeitY Mitra Launch Contributor',
      year: '2025',
      note: 'Recognized for contributing to the government citizen-query launch.',
    },
  },
  {
    role: 'Associate Product Manager',
    company: 'Synoriq',
    location: 'Jaipur, India',
    dates: 'May 2022 — Dec 2024',
    points: [
      "Delivered 30+ client features on Synoriq's lending platform (LOS, LMS, Collections) for 5+ NBFC clients.",
      'Cut development rework by 45% by turning loan workflows such as KYC, eSign, eNACH, and underwriting rules into 24+ BRDs and 40+ user stories.',
    ],
    award: {
      title: 'On-Time LMS Delivery Award',
      year: '2023',
      note: 'Awarded for delivering BFSI lending-platform (LMS) rollouts on schedule.',
    },
  },
];
