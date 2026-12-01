/**
 * Plan data for the pricing section.
 * `waMessage` is the pre-filled WhatsApp enquiry for each plan, kept next to
 * the plan so price copy and the outbound message can never disagree.
 */

export interface Plan {
  id: string;
  eyebrow: string;
  name: string;
  price: string;
  priceSuffix: string;
  compareAt?: string;
  savingNote?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  waMessage: string;
  highlighted: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'monthly',
    eyebrow: 'Flexible pay-as-you-go',
    name: 'Monthly Subscription',
    price: '₹29,000',
    priceSuffix: '/ month',
    description:
      'Ideal for working engineers who want zero long-term lock-in while progressing through the six-month roadmap.',
    features: [
      'Live weekend sessions (in-person Viman Nagar or pan-India online)',
      'Hands-on architectural code reviews & debugging clinics',
      'Full access to session recordings & current tier GitHub repos',
      'Private practitioner WhatsApp community access',
      'Cancel or pause anytime before the next billing cycle',
    ],
    ctaLabel: 'Enquire about the monthly plan',
    waMessage:
      "Hi Sudhir, I'm interested in the Monthly Subscription plan (₹29,000/month) at Nodalix Academy. Please share the next cohort start date and enrolment steps.",
    highlighted: false,
  },
  {
    id: 'complete',
    eyebrow: 'Full three-tier enterprise track',
    name: '6-Month Complete Programme',
    price: '₹1,44,999',
    priceSuffix: 'upfront',
    compareAt: '₹1,74,000',
    savingNote: 'Best value • save ₹29,001',
    description:
      'Commit to the complete Core Foundation → AI Engineering Professional → Enterprise AI Architect journey and save one full month of tuition.',
    features: [
      'Complete access to all 3 progressive tiers (months 1 to 6)',
      '1-on-1 architecture capstone defence & production code reviews',
      'Lifetime access to all enterprise reference repositories & updates',
      'Priority seat guarantee for Viman Nagar weekend in-person cohorts',
      'Direct WhatsApp & 1-on-1 technical office hours with the instructor',
    ],
    ctaLabel: 'Enquire about the 6-month programme',
    waMessage:
      "Hi Sudhir, I'm interested in the 6-Month Complete Programme (₹1,44,999 upfront — save ₹29,001) at Nodalix Academy. Let's discuss cohort dates and fit.",
    highlighted: true,
  },
];
