/**
 * Instructor and delivery-mode content.
 *
 * TODO(content): the bio, years-of-experience proof points and company names
 * below are PROVISIONAL placeholders. Replace them with verifiable details
 * before launch. The UI renders a "Provisional" tag for every item marked
 * `isPlaceholder: true`, so nothing here silently reads as a finished claim.
 */

export interface ProofPoint {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export interface InstructorProfile {
  name: string;
  role: string;
  bio: string[];
  focusAreas: string[];
  proofPoints: ProofPoint[];
  isPlaceholder: boolean;
}

export const INSTRUCTOR: InstructorProfile = {
  name: 'Your trainer',
  role: 'Principal AI Engineer & Programme Instructor',
  bio: [
    'Your trainer builds and operates production AI systems: multi-tenant retrieval services, typed Python backends, agentic workflows with hard guardrails, and the observability that keeps them honest under real enterprise load.',
    'The programme exists because the gap is no longer model knowledge. It is isolation, latency budgets, evaluation, and cost control — the engineering that separates a demo from a service a bank or insurer will actually run.',
  ],
  focusAreas: [
    'Multi-tenant FastAPI services',
    'PostgreSQL + pgvector retrieval',
    'LangGraph agent orchestration',
    'Evaluation & cost telemetry',
  ],
  proofPoints: [
    { label: 'Years building production AI', value: '10+', isPlaceholder: true },
    { label: 'Enterprise systems shipped', value: 'Multiple', isPlaceholder: true },
    { label: 'Cohort size cap', value: '12 seats', isPlaceholder: true },
  ],
  isPlaceholder: true,
};

export interface DeliveryMode {
  id: string;
  icon: 'building' | 'laptop';
  eyebrow: string;
  title: string;
  description: string;
  tagsTitle: string;
  tags: string[];
  accent: 'indigo' | 'emerald';
}

export const DELIVERY_MODES: DeliveryMode[] = [
  {
    id: 'in-person',
    icon: 'building',
    eyebrow: 'In-person weekend cohort',
    title: 'Viman Nagar, East Pune',
    description:
      'Collaborate face-to-face on whiteboards, pair-debug production FastAPI & PostgreSQL pipelines, and network with senior engineers from Pune’s premier tech parks—without battling weekday traffic.',
    tagsTitle: 'Engineers join us from',
    tags: [
      'Viman Nagar',
      'Kharadi (EON IT Park)',
      'Wadgaon Sheri',
      'Yerwada (Commerzone)',
      'Magarpatta City',
      'Weikfield IT Park',
    ],
    accent: 'indigo',
  },
  {
    id: 'online',
    icon: 'laptop',
    eyebrow: 'Interactive live online',
    title: 'Pan-India weekend cohort',
    description:
      'Join live, interactive weekend engineering sessions from anywhere in India. Not pre-recorded videos—expect live architecture debates, real-time code walkthroughs, and direct screen-share troubleshooting.',
    tagsTitle: 'Engineers join us from',
    tags: [
      'Bengaluru',
      'Hyderabad',
      'Mumbai & Navi Mumbai',
      'Delhi NCR / Gurugram',
      'Chennai',
      'Remote India',
    ],
    accent: 'emerald',
  },
];
