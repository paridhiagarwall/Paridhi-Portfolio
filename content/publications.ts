export interface Publication {
  title: string;
  summary: string;
  link: string;
}

export interface Newsletter {
  name: string;
  url: string;
  subscribers: number;
  articles: Publication[];
}

/**
 * Both of Paridhi's real LinkedIn newsletters. Summaries are drawn
 * from the actual article text, not invented.
 */
export const newsletters: Newsletter[] = [
  {
    name: 'Beyond the Title',
    url: 'https://www.linkedin.com/newsletters/beyond-the-title-%E2%9A%A1-7429235582926721025/',
    subscribers: 2024,
    articles: [
      {
        title: 'Edition #4: Some Experiences Shape You',
        summary:
          "On being the only woman on a team, twice in her career, and what that taught her about ownership, communication and showing up regardless of environment.",
        link: 'https://www.linkedin.com/pulse/edition-4-some-experiences-shape-you-paridhi-agarwal-pbeaf',
      },
      {
        title: 'When Processes Change Every Month, Consistency Becomes the Real Challenge',
        summary:
          'Frequent process change isn’t the problem — inconsistency in ownership and decision-making is. What teams can establish instead.',
        link: 'https://www.linkedin.com/pulse/when-processes-change-every-month-consistency-becomes-paridhi-agarwal-612bf',
      },
      {
        title: 'Edition #2: Aligned in Meetings, Misaligned in Execution: The Silent Team Breakdown',
        summary:
          'Why teams that look aligned in meetings still break down in execution, and the shift from blame to outcome focus that fixes it.',
        link: 'https://www.linkedin.com/pulse/aligned-meetings-misaligned-execution-silent-team-paridhi-agarwal-5fsdf',
      },
      {
        title: 'Edition #1: The Accountability Flip: Why I Stopped Asking for Permission',
        summary:
          'How she was already operating as a Product Manager long before the title caught up — and what product thinking actually looks like in the trenches.',
        link: 'https://www.linkedin.com/pulse/edition-1-accountability-flip-why-i-stopped-asking-paridhi-agarwal-f6cqf',
      },
    ],
  },
  {
    name: 'Leveling Up Your Money Game',
    url: 'https://www.linkedin.com/newsletters/leveling-up-your-money-game-7168887999370391552/',
    subscribers: 1417,
    articles: [
      {
        title: 'Navigating the R&D Cash Flow Landscape: A Strategic Approach',
        summary:
          'Strategies for managing cash flow in R&D-heavy organisations: budget planning, diversified funding, expense management, forecasting and stakeholder communication.',
        link: 'https://www.linkedin.com/pulse/navigating-rd-cash-flow-landscape-strategic-approach-paridhi-agarwal-kshtc',
      },
      {
        title: 'Sharpen Your Financial Edge: How Continuing Education in Economics Can Propel Your Career',
        summary:
          'How continuing education in economics sharpens analytical skills and opens up a wider range of careers in finance.',
        link: 'https://www.linkedin.com/pulse/sharpen-your-financial-edge-how-continuing-education-can-agarwal-deddc',
      },
      {
        title: 'Building Your Personal Finance Fortress: A Guide for Young Adults',
        summary:
          'A roadmap for young professionals: budgeting, building an emergency fund, tackling debt, investing early, and staying financially literate.',
        link: 'https://www.linkedin.com/pulse/building-your-personal-finance-fortress-guide-young-adults-agarwal-ifofc',
      },
      {
        title: 'Safeguarding Your Financial Future: A Proactive Approach to Asset Protection',
        summary:
          'Five proactive asset-protection tactics: comprehensive insurance, diversification, estate planning, cybersecurity and limited liability structures.',
        link: 'https://www.linkedin.com/pulse/safeguarding-your-financial-future-proactive-approach-paridhi-agarwal-6egkc',
      },
      {
        title: "The Importance of Cybersecurity in Today's Financial Landscape",
        summary:
          'Why cybersecurity is a necessity, not an option, for financial institutions and individuals, and practical steps to stay protected.',
        link: 'https://www.linkedin.com/pulse/importance-cybersecurity-todays-financial-landscape-paridhi-agarwal-fbx9c',
      },
    ],
  },
];

export const publicationsPending = false;
