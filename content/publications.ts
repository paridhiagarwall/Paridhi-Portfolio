export interface Publication {
  title: string;
  summary: string;
  link: string;
}

/**
 * From Paridhi's real LinkedIn newsletter, "Leveling Up Your Money
 * Game" (https://www.linkedin.com/newsletters/7168887999370391552/,
 * 1,417 subscribers). Summaries are drawn from the actual article
 * text, not invented.
 */
export const publications: Publication[] = [
  {
    title: "Navigating the R&D Cash Flow Landscape: A Strategic Approach",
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
];

export const publicationsPending = false;
