export interface CaseStudyFields {
  problem: string | null;
  who: string | null;
  why: string | null;
  alternatives: string | null;
  prioritization: string | null;
  tradeoffs: string | null;
  contribution: string | null;
  validation: string | null;
  outcomes: string | null;
  learnings: string | null;
  improvements: string | null;
}

export interface ProjectEntry {
  slug: string;
  name: string;
  category: string;
  description: string;
  link: string | null;
  linkLabel: string;
  stack: string[];
  status: string;
  caseStudy: CaseStudyFields;
}

export const caseStudyQuestions: { key: keyof CaseStudyFields; label: string }[] = [
  { key: 'problem', label: 'The problem' },
  { key: 'who', label: 'Who it was for' },
  { key: 'why', label: 'Why this, why now' },
  { key: 'alternatives', label: 'Alternatives considered' },
  { key: 'prioritization', label: 'How scope was prioritised' },
  { key: 'tradeoffs', label: 'Trade-offs made' },
  { key: 'contribution', label: 'My contribution' },
  { key: 'validation', label: 'How it was validated' },
  { key: 'outcomes', label: 'Outcomes' },
  { key: 'learnings', label: 'What I learned' },
  { key: 'improvements', label: 'What I would improve' },
];

/**
 * Only projects Paridhi explicitly cleared for public display.
 * product-discovery-lab and Documents-Documentation are internal
 * employer work product and must never be added here.
 *
 * caseStudy fields are left `null` ("pending") wherever I don't have a
 * verified answer from Paridhi — never fabricated. She fills these in
 * with her own account before the page is considered done.
 */
export const projects: ProjectEntry[] = [
  {
    slug: 'signalprompt',
    name: 'SignalPrompt',
    category: 'Full-stack, live product',
    description: 'AI SaaS platform. Frontend and backend fully built, with recurring billing live.',
    link: 'https://signal-prompt.vercel.app/',
    linkLabel: 'View live product',
    stack: ['Next.js', 'TypeScript', 'Subscription billing'],
    status: 'Live, recurring billing shipped',
    caseStudy: {
      problem:
        'People who want to use AI models well lose time hand-writing prompts from scratch, re-explaining the same scattered context — voice notes, transcripts, screenshots, documents, rough ideas — across tools, with no single workspace that turns raw input into a prompt matched to the model it will run on.',
      who: 'Four segments: guest users trying it with zero signup, free signed-in users on a 17-day trial (2 generations/day), paying Pro/Ultimate subscribers, and power users who bring their own API key (BYOK).',
      why: 'AI usage was growing but prompt quality was still manual and scattered across tools — a workspace that turns messy raw input into a model-matched prompt, with a cost model that stays sustainable (BYOK users cost the business nothing), was the open gap.',
      alternatives: null,
      prioritization:
        'Free is capped at 3 source attachments per prompt and 6 of 15 categories, enforced server-side as a real AI-provider-cost boundary. 6 of 12 templates and the last 3 saved versions are UI-only limits with no cost or security role — there to shape the free experience, not to protect spend.',
      tradeoffs:
        "No fallback or demo output once a paying user's quota is exhausted — hitting the limit shows an upgrade prompt, never a degraded result, by design. A user's own BYOK key is never rationed, since it costs the deployment nothing.",
      contribution:
        'Built and shipped end-to-end, alone: product decisions, frontend, backend, billing, and the pricing and quota model.',
      validation:
        'Vitest coverage across the prompt engine, templates, AI generation, plan/quota logic, auth routes and Razorpay signature verification.',
      outcomes:
        'Recurring billing is live via Razorpay Subscriptions (monthly/annual, auto-renewing). The product runs fully in a zero-configuration demo mode for guests, with every feature degrading gracefully when nothing is configured.',
      learnings: null,
      improvements:
        "International card payments are blocked by Razorpay's business-type eligibility, not a code gap — linking PayPal for international collection is the open path, not yet started.",
    },
  },
  {
    slug: 'sne-platform',
    name: 'SNE Platform',
    category: 'B2B sourcing platform',
    description: 'B2B sourcing platform for rural and semi-urban India.',
    link: 'https://sne-platform-nu.vercel.app',
    linkLabel: 'View live product',
    stack: ['React', 'Express', 'PostgreSQL', 'Razorpay'],
    status: 'Live product',
    caseStudy: {
      problem:
        'Small and mid-size sellers took bulk orders over phone or WhatsApp: no catalogue to browse, no price transparency, no order history, and no structured record of GST status, payment state, or dispatch timing.',
      who: 'Two sides: a customer — a business buying in bulk, usually GST-registered for resale — and an admin, the internal team managing the catalogue, quotations and fulfillment, gated behind a separate email-OTP two-factor login.',
      why: 'Unstructured phone/WhatsApp ordering was a recurring cost in lost orders, pricing disputes, no audit trail, and manual GST bookkeeping. A self-serve platform trades upfront engineering time for removing that cost going forward.',
      alternatives: null,
      prioritization:
        'In scope: catalogue, GST-aware checkout, a quotation flow for anything outside the catalogue, GST invoicing, order tracking, 30 colour themes and an English/Hindi toggle. Out of scope: required CI merge-gating (blocked by GitHub plan tier, not a choice) and any automatic refund or auto-cancellation of overdue orders.',
      tradeoffs:
        "GST is added at checkout and never deducted — the buyer reclaims it later via their own Input Tax Credit. The 20%/80% scheduled-order split uses Razorpay's partial-payment API rather than a mandate, since the customer is present and pays each installment themselves. An overdue scheduled order is held, never auto-cancelled or auto-charged — refunds stay a manual, case-by-case admin action.",
      contribution:
        'Product requirements and the full BRD/PRD, including the binding product decisions behind GST handling, the payment split, invoicing, and the limits placed on the in-app AI assistant.',
      validation:
        '470+ backend tests (Vitest + Supertest) against a real Postgres service container, plus 21 Playwright end-to-end specs; CI runs on every pull request, though required-status-check merge-gating is not available on the current private free-tier GitHub plan.',
      outcomes:
        'Live and carrying real orders and Razorpay payments (test-mode). By design: zero oversell incidents (an atomic stock ledger), zero invoice/PDF mismatches (invoices are immutable snapshots), and zero scheduled orders ever dispatched unpaid, enforced server-side.',
      learnings:
        'Small, server-enforced constraints — an atomic stock decrement, an immutable invoice snapshot, a merge-only write policy for the AI assistant — closed real risk without new infrastructure.',
      improvements:
        'WhatsApp and SMS notifications are on hold, blocked on a paid provider. Multi-vendor support was considered and deliberately dropped. Merge-gating CI needs a public repo or a paid GitHub plan, neither in place yet.',
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug) ?? null;
}
