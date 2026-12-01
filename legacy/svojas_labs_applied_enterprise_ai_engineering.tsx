import React, { useState, useMemo } from 'react';
import {
  Terminal,
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  MapPin,
  Globe,
  Calendar,
  Clock,
  CheckCircle2,
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  Activity,
  Server,
  ChevronDown,
  Mail,
  Phone,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Users,
  BookOpen,
  Zap,
  Send,
  Linkedin,
  Building2,
  Laptop,
  AlertCircle,
} from 'lucide-react';

/**
 * ============================================================================
 * CONTACT_CONFIG — Single Source of Truth (Zero-Database Configuration)
 * ============================================================================
 * Update these values in seconds before deploying to Cloudflare Pages.
 * All phone links, mailto links, WhatsApp deep links, and booking buttons
 * across the entire page automatically read from this object.
 */
const CONTACT_CONFIG = {
  brandName: 'Svojas Labs',
  instructorName: 'Sudhir',
  phoneDisplay: '+91 98XXX XXXXX',
  whatsappNumber: '9198XXXXXXXX', // Digits only with country code (no + or spaces)
  email: 'admissions@svojaslabs.in',
  location: 'Viman Nagar, Pune (10 mins from EON IT Park Kharadi & Weikfield IT Park)',
  schedule: 'Weekends Only (Sat & Sun) — In-Person & Live Online',
  lumaMasterclassUrl: 'https://lu.ma/svojas-labs',
  calBookingUrl: 'https://cal.com/svojas-labs/15min',
  linkedinUrl: 'https://linkedin.com/in/svojas-labs',
};

/**
 * Helper to generate a clean, encoded WhatsApp deep link.
 */
const buildWhatsAppUrl = (message) => {
  const cleanNumber = CONTACT_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Tech stack tags displayed in the Hero section
 */
const TECH_STACK = [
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

/**
 * Interactive System Architecture Pipeline Nodes
 */
const ARCHITECTURE_NODES = [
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

/**
 * 6-Month Progressive Curriculum (3 Tiers)
 */
const CURRICULUM_TIERS = [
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

/**
 * FAQ Data
 */
const FAQ_ITEMS = [
  {
    question: 'What are the weekend timings, and can I manage this alongside a full-time IT job?',
    answer:
      'Yes—Svojas Labs is designed exclusively for working IT professionals. Live sessions run on Saturdays and Sundays (typically 3 hours per day, morning/mid-day IST) so you never conflict with weekday sprints or US/EU client overlap calls. Every session is recorded and backed by GitHub repos.',
  },
  {
    question: 'What prerequisite experience is required to join?',
    answer:
      'You should have 3+ years of software engineering, backend, full-stack, cloud, or data engineering experience (in Python, Java, C#, Go, or Node.js). We do not waste weeks teaching basic variables or loops—if you are strong in another backend language, we provide a fast-track Python/async primer before Week 1.',
  },
  {
    question: 'Is there any difference between Viman Nagar In-Person and Pan-India Live Online?',
    answer:
      'Both cohorts follow the exact same live weekend schedule, architecture labs, code reviews, and direct instructor access. In-person learners in Viman Nagar get whiteboard architecture sessions and peer networking in East Pune, while Live Online engineers participate in real time with interactive screen-sharing and Q&A.',
  },
  {
    question: 'Do you offer a "100% placement guarantee"?',
    answer:
      'No—and we are transparent about why. Mid-to-senior engineers do not need resume-blast placement gimmicks. Instead, we focus on production-grade system architecture, deep code reviews, and real GitHub capstones that help you lead AI initiatives at your current company or clear Principal/Senior AI Engineer interviews on merit.',
  },
  {
    question: 'Should I choose the ₹29,000/month plan or the ₹1,44,999 upfront program?',
    answer:
      'Both unlock the exact same live classes, repositories, and mentorship. Choose the Monthly Subscription (₹29,000/mo) if you prefer zero lock-in and want to validate the rigor month-by-month. Choose the 6-Month Complete Program (₹1,44,999 upfront) to save ₹29,001 and guarantee uninterrupted access across all three tiers plus lifetime repository updates.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeArchId, setActiveArchId] = useState('postgres');
  const [activeTierId, setActiveTierId] = useState('tier-1');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);

  // Client-side WhatsApp Enquiry Builder state (Zero Database)
  const [builderName, setBuilderName] = useState('');
  const [builderExp, setBuilderExp] = useState('5–10 yrs');
  const [builderMode, setBuilderMode] = useState('Viman Nagar In-Person (Pune)');
  const [builderTopic, setBuilderTopic] = useState('6-Month Syllabus PDF');
  const [builderNote, setBuilderNote] = useState('');

  const activeArchNode = useMemo(
    () => ARCHITECTURE_NODES.find((node) => node.id === activeArchId) || ARCHITECTURE_NODES[0],
    [activeArchId]
  );

  const activeTier = useMemo(
    () => CURRICULUM_TIERS.find((tier) => tier.id === activeTierId) || CURRICULUM_TIERS[0],
    [activeTierId]
  );

  // Live structured WhatsApp message preview
  const generatedWhatsAppMessage = useMemo(() => {
    const greeting = builderName.trim()
      ? `Hi ${CONTACT_CONFIG.instructorName}, I'm ${builderName.trim()}.`
      : `Hi ${CONTACT_CONFIG.instructorName},`;
    const parts = [
      `${greeting} I'm reaching out regarding ${CONTACT_CONFIG.brandName}.`,
      `• Experience: ${builderExp}`,
      `• Preferred Mode: ${builderMode}`,
      `• Enquiry Topic: ${builderTopic}`,
    ];
    if (builderNote.trim()) {
      parts.push(`• Note: ${builderNote.trim()}`);
    }
    return parts.join('\n');
  }, [builderName, builderExp, builderMode, builderTopic, builderNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard environments
      const textArea = document.createElement('textarea');
      textArea.value = CONTACT_CONFIG.email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    }
  };

  const navLinks = [
    { label: 'Architecture', href: '#architecture' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Masterclass', href: '#masterclass' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const generalWhatsAppUrl = buildWhatsAppUrl(
    `Hi ${CONTACT_CONFIG.instructorName}, I'd like to enquire about the Applied Enterprise AI Engineering weekend cohort at ${CONTACT_CONFIG.brandName}.`
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-500/20 selection:text-indigo-900 scroll-smooth">
      {/* =====================================================================
          1. STICKY NAVIGATION BAR
      ====================================================================== */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group focus:outline-none">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-lg shadow-indigo-500/20">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white">
                  {CONTACT_CONFIG.brandName}
                </span>
                <span className="hidden rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-block">
                  Applied AI
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Viman Nagar, Pune • Pan-India Live
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-emerald-400 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-slate-950 px-4 pb-5 pt-3 md:hidden">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us Directly
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SECTION (Dark Enterprise Engineering Aesthetic)
      ====================================================================== */}
      <section className="relative overflow-hidden bg-slate-950 pb-20 pt-14 text-white sm:pb-24 sm:pt-20">
        {/* Subtle Engineering Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(99,102,241,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.18) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Dual-Mode Badge */}
            <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-200 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Weekend In-Person: Viman Nagar, Pune</span>
              <span className="text-slate-500">•</span>
              <span>Live Online: Pan-India</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Applied Enterprise AI Engineering for{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Mid-to-Senior Developers
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Skip beginner Python syntax and hollow placement gimmicks. Master production{' '}
              <span className="font-mono text-indigo-300">FastAPI</span>,{' '}
              <span className="font-mono text-indigo-300">Pydantic v2</span>,{' '}
              <span className="font-mono text-emerald-300">PostgreSQL RLS</span>,{' '}
              <span className="font-mono text-emerald-300">Hybrid RAG</span>,{' '}
              <span className="font-mono text-indigo-300">SLMs</span>, and{' '}
              <span className="font-mono text-indigo-300">LangGraph</span> multi-agent systems over
              6 intensive, practitioner-led weekends.
            </p>

            {/* Dual CTAs */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#masterclass"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-400 sm:w-auto sm:text-base"
              >
                <Calendar className="h-4 w-4" />
                Reserve Free 90-Min Architecture Masterclass
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                Direct WhatsApp Enquiry
              </a>
            </div>

            {/* Key Practitioner Proof Strip */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-y border-slate-800/80 py-5 text-left sm:grid-cols-3 sm:text-center">
              <div className="flex items-center gap-3 sm:justify-center">
                <Users className="h-5 w-5 shrink-0 text-indigo-400" />
                <span className="text-sm text-slate-300">
                  Built strictly for <strong className="text-white">3+ yrs IT engineers</strong>
                </span>
              </div>
              <div className="flex items-center gap-3 sm:justify-center">
                <Clock className="h-5 w-5 shrink-0 text-emerald-400" />
                <span className="text-sm text-slate-300">
                  <strong className="text-white">Sat & Sun only</strong> — zero weekday disruption
                </span>
              </div>
              <div className="flex items-center gap-3 sm:justify-center">
                <ShieldCheck className="h-5 w-5 shrink-0 text-indigo-400" />
                <span className="text-sm text-slate-300">
                  <strong className="text-white">Architecture-first</strong> — real code reviews
                </span>
              </div>
            </div>

            {/* Monospace Tech Stack Strip */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                Production Stack You Will Ship
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 shadow-sm transition-colors hover:border-indigo-500/50 hover:text-indigo-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE SYSTEM ARCHITECTURE PREVIEW
      ====================================================================== */}
      <section id="architecture" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Layers className="h-3.5 w-3.5" />
              What You Will Actually Build
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Production Multi-Tenant RAG & Agentic Pipeline
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Most courses stop at toy Jupyter notebooks. Click any layer in the architecture below
              to inspect the exact enterprise components you will design, code, and debug.
            </p>
          </div>

          {/* Interactive Flow Diagram */}
          <div className="mt-10">
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-0">
              {ARCHITECTURE_NODES.map((node, index) => {
                const Icon = node.icon;
                const isSelected = node.id === activeArchNode.id;
                return (
                  <React.Fragment key={node.id}>
                    <button
                      type="button"
                      onClick={() => setActiveArchId(node.id)}
                      className={`group relative flex flex-1 flex-col rounded-xl border p-4 text-left transition-all focus:outline-none ${
                        isSelected
                          ? 'border-indigo-600 bg-slate-950 text-white shadow-xl shadow-indigo-500/15 ring-2 ring-indigo-500/40'
                          : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-indigo-300 hover:bg-white hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isSelected ? 'text-emerald-400' : 'text-indigo-600'
                          }`}
                        >
                          LAYER {node.step}
                        </span>
                        <div
                          className={`rounded-lg p-1.5 ${
                            isSelected
                              ? 'bg-indigo-500/20 text-indigo-300'
                              : 'bg-slate-200/70 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <h3 className="mt-3 text-sm font-bold leading-snug">{node.shortTitle}</h3>
                      <p
                        className={`mt-1 text-xs ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {node.subtitle}
                      </p>
                    </button>

                    {/* Connector Arrow between Nodes */}
                    {index < ARCHITECTURE_NODES.length - 1 && (
                      <div className="flex items-center justify-center py-0.5 lg:px-2 lg:py-0">
                        <svg
                          className="h-5 w-5 rotate-90 text-slate-400 lg:rotate-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Active Layer Deep-Dive Panel */}
            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-indigo-500/20 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-300">
                      LAYER {activeArchNode.step}
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      {activeArchNode.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-white">{activeArchNode.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeArchNode.summary}
                  </p>
                </div>

                {/* Tools for this Layer */}
                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  {activeArchNode.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-emerald-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 md:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    <Code2 className="h-4 w-4" />
                    What You Engineer
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeArchNode.buildItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                    <AlertCircle className="h-4 w-4" />
                    Production Failure Modes You Debug
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeArchNode.debugItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. 6-MONTH WEEKEND CURRICULUM (3 Progressive Tiers)
      ====================================================================== */}
      <section id="curriculum" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                <BookOpen className="h-3.5 w-3.5" />
                6-Month Weekend Roadmap
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Three Progressive Engineering Tiers
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every 2-month tier culminates in a production-grade architecture milestone reviewed
                line-by-line—not multiple-choice quizzes.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hi ${CONTACT_CONFIG.instructorName}, please share the detailed 6-month Svojas Labs Applied AI Engineering syllabus PDF.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-indigo-400 hover:text-indigo-700"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              Request Full Syllabus PDF on WhatsApp
            </a>
          </div>

          {/* Interactive Tier Tabs */}
          <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
            {CURRICULUM_TIERS.map((tier) => {
              const isActive = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTierId(tier.id)}
                  className={`flex flex-col rounded-xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-indigo-600 bg-white shadow-lg ring-2 ring-indigo-500/20'
                      : 'border-slate-200 bg-slate-100/70 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {tier.tierLabel}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-500">
                      {tier.months}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{tier.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{tier.tagline}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Tier Module Breakdown */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  <span>{activeTier.tierLabel}</span>
                  <span>•</span>
                  <span>{activeTier.months}</span>
                </div>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">{activeTier.title}</h3>
              </div>
              <div className="max-w-md rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-950">
                <strong className="font-semibold text-emerald-800">Milestone Deliverable: </strong>
                {activeTier.outcome}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {activeTier.modules.map((mod, idx) => (
                <div
                  key={mod.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5"
                >
                  <span className="font-mono text-xs font-bold text-slate-400">
                    MODULE 0{idx + 1}
                  </span>
                  <h4 className="mt-1.5 text-base font-bold text-slate-900">{mod.title}</h4>
                  <ul className="mt-4 space-y-2.5">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FREE 90-MINUTE WEEKEND ARCHITECTURE MASTERCLASS
      ====================================================================== */}
      <section id="masterclass" className="scroll-mt-20 bg-slate-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 p-6 shadow-2xl sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Content */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Free Live Weekend Session • 90 Minutes
                </div>

                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Building a Multi-Tenant RAG Service with FastAPI & PostgreSQL RLS in 90 Minutes
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Experience our teaching rigor before committing a single rupee. Watch a live,
                  end-to-end architecture walkthrough—no slides fluff, pure production code, database
                  isolation policies, and open Q&A.
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-200">
                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2">
                    <Calendar className="h-4 w-4 text-indigo-400" />
                    <span>Upcoming Weekend (Sat / Sun)</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2">
                    <Laptop className="h-4 w-4 text-emerald-400" />
                    <span>Live Online + GitHub Repo Included</span>
                  </div>
                </div>

                {/* Masterclass CTAs */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CONTACT_CONFIG.lumaMasterclassUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-400 sm:text-base"
                  >
                    Register Free on Luma
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi ${CONTACT_CONFIG.instructorName}, please notify me on WhatsApp for the upcoming Free 90-Min Architecture Masterclass (FastAPI + PostgreSQL RLS).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition-all hover:border-emerald-500/50 hover:bg-slate-800 sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Get Notified on WhatsApp
                  </a>
                </div>
              </div>

              {/* Right Filter Card: Who This Is For */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    Strict Audience Filter — Who This Is For
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    <li className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>
                        <strong className="text-white">3+ years experience</strong> in Python,
                        Java, C#, Node.js, Full-Stack, Cloud, or Data Engineering.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>
                        Senior ICs, Tech Leads, and Architects who want{' '}
                        <strong className="text-white">production architecture depth</strong>, not
                        introductory Python syntax.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>
                        Engineers tired of toy prompt demos who need{' '}
                        <strong className="text-white">
                          security, latency, and evaluation rigor
                        </strong>
                        .
                      </span>
                    </li>
                  </ul>

                  <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs text-slate-400">
                    <strong className="text-slate-200">Not a fit for:</strong> Freshers looking for
                    basic coding tutorials or mass placement-agency guarantees.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TRANSPARENT PRICING SECTION
      ====================================================================== */}
      <section id="pricing" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Transparent Tuition
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Simple, No-Gimmick Pricing
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Same weekend access, same production codebase, and direct mentorship across both
              plans—whether you join in Viman Nagar or Live Online.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            {/* Plan 1: Monthly Subscription */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Flexible Pay-As-You-Go
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">Monthly Subscription</h3>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                    ₹29,000
                  </span>
                  <span className="text-sm font-medium text-slate-500">/ month</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Ideal for working engineers who want zero long-term lock-in while progressing
                  through the 6-month roadmap.
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-700">
                  {[
                    'Live weekend sessions (In-Person Viman Nagar or Pan-India Online)',
                    'Hands-on architectural code reviews & debugging clinics',
                    'Full access to session recordings & current tier GitHub repos',
                    'Private practitioner WhatsApp community access',
                    'Cancel or pause anytime before the next billing cycle',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hi ${CONTACT_CONFIG.instructorName}, I'm interested in the Monthly Subscription plan (₹29,000/month) at ${CONTACT_CONFIG.brandName}. Please share the next cohort start date and enrollment steps.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Enquire for Monthly Plan on WhatsApp
              </a>
            </div>

            {/* Plan 2: 6-Month Complete Program (Best Value) */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-indigo-600 bg-slate-950 p-8 text-white shadow-2xl shadow-indigo-500/15">
              <div className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md">
                Best Value • Save ₹29,001
              </div>

              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Full 3-Tier Enterprise Track
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">6-Month Complete Program</h3>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    ₹1,44,999
                  </span>
                  <span className="text-sm font-medium text-slate-400">upfront</span>
                  <span className="ml-1 text-sm text-slate-500 line-through">₹1,74,000</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Commit to the complete Core Foundation → AI Engineering Professional → Enterprise
                  AI Architect journey and save one full month of tuition.
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-800 pt-6 text-sm text-slate-200">
                  {[
                    'Complete access to all 3 Progressive Tiers (Months 1 to 6)',
                    '1-on-1 architecture capstone defense & production code reviews',
                    'Lifetime access to all enterprise reference repositories & updates',
                    'Priority seat guarantee for Viman Nagar weekend in-person cohorts',
                    'Direct WhatsApp & 1-on-1 technical office hours with instructor',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hi ${CONTACT_CONFIG.instructorName}, I'm interested in the 6-Month Complete Program (₹1,44,999 upfront — Save ₹29,001) at ${CONTACT_CONFIG.brandName}. Let's discuss cohort dates and fit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire for 6-Month Program on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. LOCAL EAST PUNE & PAN-INDIA REACH SECTION (SEO-Friendly)
      ====================================================================== */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-slate-800">
              <Globe className="h-3.5 w-3.5" />
              Dual-Mode Delivery
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built for East Pune’s IT Corridor — Accessible Across India
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* East Pune In-Person Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase text-indigo-600">
                    In-Person Weekend Cohort
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Viman Nagar, East Pune</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Collaborate face-to-face on whiteboards, pair-debug production FastAPI & PostgreSQL
                pipelines, and network with senior engineers from Pune’s premier tech parks—without
                battling weekday traffic.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Viman Nagar',
                  'Kharadi (EON IT Park)',
                  'Wadgaon Sheri',
                  'Yerwada (Commerzone)',
                  'Magarpatta City',
                  'Weikfield IT Park',
                ].map((hub) => (
                  <span
                    key={hub}
                    className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-medium text-indigo-800"
                  >
                    <MapPin className="h-3 w-3" />
                    {hub}
                  </span>
                ))}
              </div>
            </div>

            {/* Pan-India Live Online Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Laptop className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase text-emerald-600">
                    Interactive Live Online
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">Pan-India Weekend Cohort</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Join live, interactive weekend engineering sessions from anywhere in India. Not
                pre-recorded videos—expect live architecture debates, real-time code walkthroughs,
                and direct screen-share troubleshooting.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Bengaluru',
                  'Hyderabad',
                  'Mumbai & Navi Mumbai',
                  'Delhi NCR / Gurugram',
                  'Chennai',
                  'Remote India',
                ].map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-800"
                  >
                    <Globe className="h-3 w-3" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. DIRECT CONTACT & ZERO-DATABASE ENQUIRIES SECTION (#contact)
      ====================================================================== */}
      <section id="contact" className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <MessageCircle className="h-3.5 w-3.5" />
              Direct Enquiries — No Sales Bots
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Speak Directly with {CONTACT_CONFIG.instructorName}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              No call centers, no lead-capture forms that disappear into a CRM. Reach out directly
              via WhatsApp, phone, email, or book a 15-minute technical fit call.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Prominent Direct Contact Details Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white shadow-xl lg:col-span-5">
              <div>
                <h3 className="text-xl font-bold text-white">Direct Contact Details</h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Fastest response on WhatsApp between 9:00 AM – 9:00 PM IST.
                </p>

                <div className="mt-7 space-y-5">
                  {/* Phone & WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        WhatsApp & Direct Phone
                      </div>
                      <a
                        href={`tel:${CONTACT_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                        className="mt-0.5 block text-base font-semibold text-white hover:text-emerald-300"
                      >
                        {CONTACT_CONFIG.phoneDisplay}
                      </a>
                      <a
                        href={generalWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline"
                      >
                        Open WhatsApp Chat <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* Direct Email + One-Click Copy */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Direct Email
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${CONTACT_CONFIG.email}`}
                          className="truncate text-base font-semibold text-white hover:text-indigo-300"
                        >
                          {CONTACT_CONFIG.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400 hover:text-white"
                        >
                          {emailCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Pune Campus Location
                      </div>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-200">
                        {CONTACT_CONFIG.location}
                      </p>
                    </div>
                  </div>

                  {/* Weekend Timings */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Cohort Schedule
                      </div>
                      <p className="mt-0.5 text-sm text-slate-200">{CONTACT_CONFIG.schedule}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 1-on-1 Cal.com Career-Fit Call Box */}
              <div className="mt-8 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
                <div className="text-sm font-semibold text-white">
                  Prefer a 15-Min 1-on-1 Career-Fit Call?
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Discuss your current tech stack, architectural goals, and whether this cohort fits
                  your seniority level.
                </p>
                <a
                  href={CONTACT_CONFIG.calBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
                >
                  <Calendar className="h-4 w-4" />
                  Book 1-on-1 Slot on Cal.com
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Client-Side Interactive Quick WhatsApp Enquiry Builder */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 shadow-sm lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Quick WhatsApp Enquiry Builder
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Select your options below to generate a structured WhatsApp message instantly
                    (zero data stored on any server).
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {/* Experience Level */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    1. Your Engineering Experience
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2.5">
                    {['3–5 yrs', '5–10 yrs', '10+ yrs'].map((exp) => (
                      <button
                        key={exp}
                        type="button"
                        onClick={() => setBuilderExp(exp)}
                        className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                          builderExp === exp
                            ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400'
                        }`}
                      >
                        {exp}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Mode */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    2. Preferred Learning Mode
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {['Viman Nagar In-Person (Pune)', 'Live Online (Pan-India)'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setBuilderMode(mode)}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                          builderMode === mode
                            ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Enquiry Topic */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    3. Enquiry Topic
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      '6-Month Syllabus PDF',
                      '1-on-1 Career-Fit Call',
                      'Upcoming Cohort Dates',
                      'Free 90-Min Masterclass',
                    ].map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setBuilderTopic(topic)}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                          builderTopic === topic
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Name & Note */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="builder-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="builder-name"
                      type="text"
                      value={builderName}
                      onChange={(e) => setBuilderName(e.target.value)}
                      placeholder="e.g., Rohan Kulkarni"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="builder-note"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Specific Question (Optional)
                    </label>
                    <input
                      id="builder-note"
                      type="text"
                      value={builderNote}
                      onChange={(e) => setBuilderNote(e.target.value)}
                      placeholder="e.g., Currently working in Java/Spring"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                {/* Live Message Preview */}
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      WhatsApp Message Preview
                    </span>
                    <span className="font-mono text-[11px] text-emerald-600">Ready to send</span>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                    {generatedWhatsAppMessage}
                  </pre>
                </div>

                {/* Send on WhatsApp CTA */}
                <a
                  href={buildWhatsAppUrl(generatedWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 sm:text-base"
                >
                  <Send className="h-4 w-4" />
                  Send on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FAQ ACCORDION
      ====================================================================== */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Straight Answers for Working Engineers
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                  >
                    <span className="text-base font-semibold text-slate-900">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FOOTER
      ====================================================================== */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 text-white">
                  <Terminal className="h-4 w-4" />
                </div>
                <span className="text-lg font-bold text-white">{CONTACT_CONFIG.brandName}</span>
              </div>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
                Applied Enterprise AI Engineering for Mid-to-Senior Developers. Weekend In-Person in
                Viman Nagar, Pune & Live Online across India.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-indigo-400" />
                LinkedIn
              </a>
              <a
                href={CONTACT_CONFIG.lumaMasterclassUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
              >
                <Calendar className="h-4 w-4 text-emerald-400" />
                Luma Masterclass
              </a>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-indigo-400" />
                {CONTACT_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {CONTACT_CONFIG.brandName}. All rights reserved.
            </span>
            <span className="font-mono">
              Zero-Database Static Site • Ready for Cloudflare Pages
            </span>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          PERSISTENT FLOATING WHATSAPP BUTTON
      ====================================================================== */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/40"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}