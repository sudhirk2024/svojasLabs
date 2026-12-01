import {
  Activity,
  Clock,
  Cpu,
  Database,
  Server,
  ShieldCheck,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/**
 * Programme content: the stack, the architecture layers and the three tiers.
 * This is the only place course content lives; sections render it generically.
 */

export const TECH_STACK: string[] = [
  'Python',
  'FastAPI',
  'Pydantic v2',
  'PostgreSQL + pgvector',
  'Row-Level Security (RLS)',
  'LangGraph',
  'Ollama (SLMs)',
  'LiteLLM',
  'Ragas',
];

export interface Highlight {
  icon: LucideIcon;
  label: string;
  strong: string;
  accent: 'indigo' | 'emerald';
}

export const PROGRAM_HIGHLIGHTS: Highlight[] = [
  {
    icon: Users,
    label: 'Built strictly for working professionals',
    strong: '3+ yrs IT engineers',
    accent: 'indigo',
  },
  {
    icon: Clock,
    label: 'Zero weekday disruption',
    strong: 'Sat & Sun only',
    accent: 'emerald',
  },
  {
    icon: ShieldCheck,
    label: 'Real code reviews, not quizzes',
    strong: 'Architecture-first',
    accent: 'indigo',
  },
];

export type Accent = 'indigo' | 'emerald';

export interface ArchitectureNode {
  id: string;
  step: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: Accent;
  summary: string;
  buildItems: string[];
  debugItems: string[];
  tools: string[];
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'gateway',
    step: '01',
    shortTitle: 'Client / API Gateway',
    title: 'Client & Edge API Gateway',
    subtitle: 'Auth, Tenant Context & Rate Limits',
    icon: Server,
    accent: 'indigo',
    summary:
      'Every enterprise AI request begins with strict tenant identity extraction, JWT verification, streaming SSE/WebSocket handling, and token-aware rate limiting before touching an LLM.',
    buildItems: [
      'JWT claims extraction & tenant-ID propagation headers',
      'Server-Sent Events (SSE) token streaming to web/enterprise clients',
      'Per-tenant quota enforcement & request idempotency keys',
    ],
    debugItems: [
      'Eliminating streaming timeouts behind Nginx / Cloudflare proxies',
      'Preventing cross-tenant cache bleed under concurrent load',
    ],
    tools: ['HTTP/2 SSE', 'JWT / OAuth2', 'Redis Rate Limit', 'OpenAPI 3.1'],
  },
  {
    id: 'fastapi',
    step: '02',
    shortTitle: 'Async FastAPI + Pydantic v2',
    title: 'Async FastAPI & Pydantic v2 Service Layer',
    subtitle: 'Typed Contracts & Concurrency',
    icon: Zap,
    accent: 'emerald',
    summary:
      'Build non-blocking Python microservices using strict Pydantic v2 schemas for deterministic LLM JSON outputs, dependency injection, and clean lifecycle management.',
    buildItems: [
      'Async/await request pipelines with connection pooling',
      'Strict Pydantic v2 validators for structured LLM extraction & retries',
      'Background ingestion workers for PDF/doc chunking & embeddings',
    ],
    debugItems: [
      'Profiling event-loop blocking caused by synchronous SDK calls',
      'Handling malformed LLM JSON gracefully without crashing workers',
    ],
    tools: ['FastAPI', 'Pydantic v2', 'Uvicorn', 'Asyncio', 'SQLAlchemy 2.0'],
  },
  {
    id: 'orchestrator',
    step: '03',
    shortTitle: 'LangGraph + LiteLLM / SLM',
    title: 'Multi-Agent Orchestrator & SLM Router',
    subtitle: 'Stateful Graphs & Cost Routing',
    icon: Cpu,
    accent: 'indigo',
    summary:
      'Orchestrate stateful tool-calling agents with LangGraph while routing simple classification or summarization tasks to local/hosted SLMs via LiteLLM to cut inference spend by 60–80%.',
    buildItems: [
      'Stateful LangGraph workflows with human-in-the-loop checkpoints',
      'LiteLLM gateway routing between frontier LLMs and Ollama SLMs',
      'Fallback chains, circuit breakers, and tool-execution sandboxing',
    ],
    debugItems: [
      'Breaking infinite agent loops with deterministic max-step guards',
      'Reducing P95 tail latency via semantic caching & SLM distillation',
    ],
    tools: ['LangGraph', 'LiteLLM', 'Ollama (SLMs)', 'Tool Calling', 'MCP'],
  },
  {
    id: 'postgres',
    step: '04',
    shortTitle: 'PostgreSQL + pgvector + RLS',
    title: 'PostgreSQL, pgvector & Row-Level Security',
    subtitle: 'Multi-Tenant Hybrid Retrieval',
    icon: Database,
    accent: 'emerald',
    summary:
      'Consolidate relational metadata, vector embeddings, and full-text BM25 search inside PostgreSQL—enforcing airtight tenant isolation directly at the database engine level using RLS.',
    buildItems: [
      'Hybrid retrieval combining pgvector HNSW + PostgreSQL tsvector + Reciprocal Rank Fusion',
      'Database-enforced Row-Level Security (RLS) policies per tenant session',
      'Metadata pre-filtering and cross-encoder reranking pipelines',
    ],
    debugItems: [
      'Fixing slow HNSW index scans when combined with selective WHERE clauses',
      'Auditing RLS session variables across pooled async database connections',
    ],
    tools: ['PostgreSQL 16', 'pgvector (HNSW)', 'RLS Policies', 'BM25 + RRF'],
  },
  {
    id: 'eval',
    step: '05',
    shortTitle: 'Ragas Eval & Telemetry',
    title: 'Automated Evaluation, Guardrails & Telemetry',
    subtitle: 'Continuous Quality in Production',
    icon: Activity,
    accent: 'indigo',
    summary:
      'Move beyond "vibe checks." Ship CI/CD evaluation suites using Ragas to measure faithfulness, context precision, and hallucination rates alongside per-tenant cost telemetry.',
    buildItems: [
      'Golden dataset curation & automated Ragas regression pipelines in CI',
      'PII redaction, prompt-injection filters, and output policy guardrails',
      'Trace-level latency, token usage, and per-tenant cost attribution',
    ],
    debugItems: [
      'Diagnosing retrieval recall drops vs. generator hallucination failures',
      'Pinpointing silent prompt regressions before deploying to production',
    ],
    tools: ['Ragas', 'OpenTelemetry', 'Structured Logging', 'Guardrails'],
  },
];

export interface CurriculumModule {
  title: string;
  topics: string[];
}

export interface CurriculumTier {
  id: string;
  tierLabel: string;
  months: string;
  title: string;
  tagline: string;
  outcome: string;
  modules: CurriculumModule[];
}

export const CURRICULUM_TIERS: CurriculumTier[] = [
  {
    id: 'tier-1',
    tierLabel: 'Tier 1',
    months: 'Months 1–2',
    title: 'Core AI Foundation',
    tagline: 'Production Python Backend & Deterministic LLM Engineering',
    outcome:
      'Ship a containerized, async FastAPI AI microservice with strict Pydantic v2 contracts, PostgreSQL persistence, and optimized token latency.',
    modules: [
      {
        title: 'Async Python & FastAPI Production Patterns',
        topics: [
          'Event-loop internals, async dependency injection, and lifespan hooks',
          'Streaming SSE endpoints, structured error handling, and OpenAPI contracts',
          'Async SQLAlchemy 2.0 & PostgreSQL connection pooling',
        ],
      },
      {
        title: 'Pydantic v2 & Deterministic Structured Outputs',
        topics: [
          'Schema-first prompt engineering and strict JSON mode validation',
          'Retry policies, fallback parsers, and typed domain models',
          'Context window budgeting, prompt caching, and latency profiling',
        ],
      },
      {
        title: 'LLM API Internals & Cost Engineering',
        topics: [
          'Tokenization economics, streaming TTFT vs. throughput optimization',
          'Batch processing, async concurrency limits, and rate-limit backoffs',
          'Hands-on Capstone 1: Production Document Extraction & Analysis API',
        ],
      },
    ],
  },
  {
    id: 'tier-2',
    tierLabel: 'Tier 2',
    months: 'Months 3–4',
    title: 'AI Engineering Professional',
    tagline: 'Production RAG, Hybrid Search, SLMs & Automated Evaluation',
    outcome:
      'Architect a high-recall hybrid RAG engine backed by pgvector, local/hosted SLMs via Ollama & LiteLLM, and an automated Ragas evaluation harness.',
    modules: [
      {
        title: 'Production RAG & Document Ingestion Pipelines',
        topics: [
          'Layout-aware parsing for enterprise PDFs, tables, and complex docs',
          'Semantic & hierarchical chunking strategies with metadata enrichment',
          'PostgreSQL + pgvector HNSW indexing and tuning for scale',
        ],
      },
      {
        title: 'Hybrid Retrieval & Reranking Architecture',
        topics: [
          'Combining dense vector search with PostgreSQL BM25 full-text search',
          'Reciprocal Rank Fusion (RRF), query rewriting, and cross-encoder reranking',
          'Eliminating "lost in the middle" context degradation',
        ],
      },
      {
        title: 'Small Language Models (SLMs), LiteLLM & Ragas Evaluation',
        topics: [
          'Running quantized SLMs locally & on cloud GPUs with Ollama',
          'LiteLLM proxy routing: cascading cheap SLMs with frontier fallbacks',
          'Automated evaluation with Ragas (Faithfulness, Context Recall, Answer Relevancy)',
        ],
      },
    ],
  },
  {
    id: 'tier-3',
    tierLabel: 'Tier 3',
    months: 'Months 5–6',
    title: 'Enterprise AI Architect',
    tagline: 'Multi-Agent Systems, Multi-Tenant RLS & Production Deployment',
    outcome:
      'Deliver a secure, multi-tenant enterprise AI platform with LangGraph agents, PostgreSQL Row-Level Security, security guardrails, and cloud deployment.',
    modules: [
      {
        title: 'Multi-Agent Orchestration with LangGraph',
        topics: [
          'Stateful agent graphs, conditional routing, and durable checkpointing',
          'Human-in-the-loop approvals, safe tool calling, and MCP integrations',
          'Preventing infinite loops, state bloat, and runaway token spend',
        ],
      },
      {
        title: 'Multi-Tenant PostgreSQL Row-Level Security (RLS) & Guardrails',
        topics: [
          'Designing tenant-isolated vector & relational tables with Postgres RLS',
          'Session context enforcement across async pools & background workers',
          'Prompt injection defense, PII scrubbing, and enterprise audit trails',
        ],
      },
      {
        title: 'Spec-Driven AI Engineering & Cloud Deployment',
        topics: [
          'Spec-driven AI-assisted engineering workflows for senior teams',
          'Dockerized production builds, CI/CD eval gates, and telemetry dashboards',
          'Final Architecture Review: Live production defense with instructor feedback',
        ],
      },
    ],
  },
];
