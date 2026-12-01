/**
 * Course catalogue.
 *
 * The flagship entry is the real six-month programme. The three shorter
 * intensives are marked `status: 'planned'` and labelled in the UI as
 * previews so the catalogue never advertises a product that does not exist.
 *
 * TODO(content): confirm or remove the planned intensives before launch.
 */

export type CourseStatus = 'open' | 'planned';

export interface Course {
  slug: string;
  title: string;
  kind: 'Flagship programme' | 'Intensive' | 'Workshop';
  duration: string;
  mode: string;
  level: string;
  summary: string;
  outcomes: string[];
  status: CourseStatus;
  priceLabel: string;
  /** Curriculum tier ids from `program.ts`, used for the flagship detail page. */
  tierIds?: string[];
}

export const COURSES: Course[] = [
  {
    slug: 'enterprise-ai-engineering',
    title: 'Applied Enterprise AI Engineering',
    kind: 'Flagship programme',
    duration: '6 months',
    mode: 'In-person Pune or live online',
    level: '3+ years engineering experience',
    summary:
      'The complete path from async FastAPI services to multi-tenant RAG, agentic orchestration, database-enforced isolation and CI evaluation gates.',
    outcomes: [
      'Ship a typed async FastAPI service with streaming SSE endpoints',
      'Build hybrid pgvector + BM25 retrieval with reranking',
      'Enforce tenant isolation with PostgreSQL row-level security',
      'Operate LangGraph agents with cost and evaluation guardrails',
    ],
    status: 'open',
    priceLabel: 'From ₹29,000 / month',
    tierIds: ['tier-1', 'tier-2', 'tier-3'],
  },
  {
    slug: 'production-rag-hybrid-search',
    title: 'Production RAG & Hybrid Search',
    kind: 'Intensive',
    duration: '4 weekends',
    mode: 'Live online',
    level: 'Backend engineers shipping retrieval',
    summary:
      'A focused build of the retrieval half of the stack: ingestion, chunking, pgvector HNSW tuning, BM25 fusion and reranking measured against a golden set.',
    outcomes: [
      'Design layout-aware ingestion pipelines for messy PDFs',
      'Combine dense and lexical retrieval with reciprocal rank fusion',
      'Tune HNSW indexes against selective metadata filters',
      'Measure recall before touching the generator prompt',
    ],
    status: 'planned',
    priceLabel: 'Pricing to be announced',
  },
  {
    slug: 'langgraph-agent-systems',
    title: 'LangGraph Agent Systems',
    kind: 'Workshop',
    duration: '3 weekends',
    mode: 'Live online',
    level: 'Engineers with an LLM API in production',
    summary:
      'Stateful graphs, durable checkpoints, human-in-the-loop approvals and the deterministic guards that stop agents from looping or burning budget.',
    outcomes: [
      'Model multi-step tool use as an explicit state machine',
      'Add durable checkpoints and resumable human approval steps',
      'Cap step counts, tool scope and per-run token spend',
      'Trace agent failures back to a specific graph transition',
    ],
    status: 'planned',
    priceLabel: 'Pricing to be announced',
  },
  {
    slug: 'fastapi-for-ai-backends',
    title: 'FastAPI for AI Backends',
    kind: 'Intensive',
    duration: '2 weekends',
    mode: 'Live online',
    level: 'Engineers new to async Python',
    summary:
      'The async, typed foundation: dependency injection, lifespan management, SSE streaming and Pydantic v2 contracts that make LLM output safe to persist.',
    outcomes: [
      'Structure an async service without blocking the event loop',
      'Stream tokens to browsers with correct backpressure',
      'Validate and retry structured LLM output with Pydantic v2',
      'Ship Type 1 errors that are debuggable, not 500s',
    ],
    status: 'planned',
    priceLabel: 'Pricing to be announced',
  },
];

export function findCourse(slug: string | undefined): Course | undefined {
  return COURSES.find((course) => course.slug === slug);
}
