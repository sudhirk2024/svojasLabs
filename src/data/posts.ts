/**
 * Resource articles.
 *
 * Kept as structured blocks rather than raw HTML so the renderer controls
 * typography and no CMS or markdown dependency is needed. Content is technical
 * guidance only — no ratings, placement numbers or client claims.
 */

export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; code: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  author: string;
  blocks: PostBlock[];
}

export const POSTS: Post[] = [
  {
    slug: 'row-level-security-multi-tenant-rag',
    title: 'Row-level security is the multi-tenant boundary you actually want',
    excerpt:
      'Filtering by tenant_id in every query is a code-review habit. PostgreSQL row-level security makes isolation a property of the database.',
    category: 'Architecture',
    publishedAt: '2026-11-18',
    readingMinutes: 6,
    author: 'Nodalix Academy',
    blocks: [
      {
        type: 'p',
        text: 'Most multi-tenant RAG services start with a convention: every query filters on tenant_id, every developer remembers, and every code review catches the one that did not. That works until a background worker reuses a connection and the filter is skipped. Row-level security moves the guarantee into the engine, where it cannot be forgotten.',
      },
      { type: 'h2', text: 'The policy, not the query' },
      {
        type: 'p',
        text: 'Enable RLS on the table, then define a policy that reads a session variable. Application code sets the tenant once per request or job, and every statement on that connection is scoped automatically.',
      },
      {
        type: 'code',
        code: `ALTER TABLE documents ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY tenant_isolation ON documents\n  USING (tenant_id = current_setting('app.tenant_id')::uuid);`,
      },
      { type: 'h2', text: 'Where pooled connections break it' },
      {
        type: 'p',
        text: 'The failure mode is not the policy — it is connection reuse. An async pool hands the same connection to the next request, still carrying the previous tenant setting. Set the variable inside the transaction, and reset it on release, so a request can never inherit a neighbour’s scope.',
      },
      {
        type: 'ul',
        items: [
          'Set app.tenant_id with SET LOCAL inside the request transaction.',
          'Never set it once at application startup.',
          'Test isolation explicitly: connect as tenant A, query as tenant B, assert zero rows.',
          'Cover background ingestion workers, not just HTTP handlers.',
        ],
      },
      {
        type: 'p',
        text: 'Vector search does not change the model. pgvector queries are still SQL, so RLS applies before distance ordering — which is exactly the behaviour you want when one tenant must never influence another’s recall.',
      },
    ],
  },
  {
    slug: 'measure-retrieval-before-generation',
    title: 'Your RAG evaluation is blaming the wrong component',
    excerpt:
      'When answers look wrong, teams rewrite prompts. Usually the context never contained the answer. Measure retrieval first.',
    category: 'Evaluation',
    publishedAt: '2026-11-04',
    readingMinutes: 5,
    author: 'Nodalix Academy',
    blocks: [
      {
        type: 'p',
        text: 'A hallucination report is a symptom, not a diagnosis. If the retrieved context does not contain the answer, a better prompt can only make the model sound more confident about less information.',
      },
      { type: 'h2', text: 'Two numbers, in order' },
      {
        type: 'p',
        text: 'Start with context recall: for each golden question, is the supporting passage present in the top-k results at all? Then measure faithfulness on the answers. If recall is low, generator work is wasted effort. If recall is high and faithfulness is low, the prompt and context assembly are the problem.',
      },
      {
        type: 'ul',
        items: [
          'Curate 40–60 golden questions with known supporting passages.',
          'Record recall@k and MRR for every retrieval change.',
          'Only then compare generated answers against the same set.',
          'Version the golden set; a moving benchmark measures nothing.',
        ],
      },
      {
        type: 'p',
        text: 'This ordering also protects your budget. Retrieval fixes are deterministic and cheap to verify. Prompt iteration is expensive, non-deterministic, and easy to overfit to the handful of examples someone noticed in production.',
      },
    ],
  },
  {
    slug: 'cost-routing-with-litellm',
    title: 'Cost routing: when the small model is the right answer',
    excerpt:
      'Classification, extraction and summarisation rarely need a frontier model. A router with explicit fallbacks cuts spend without risking quality.',
    category: 'Cost engineering',
    publishedAt: '2026-10-21',
    readingMinutes: 7,
    author: 'Nodalix Academy',
    blocks: [
      {
        type: 'p',
        text: 'The default architecture sends every request to the largest model available and then wonders why the invoice scales linearly with usage. Most production traffic is boring: routing, tagging, extraction into a fixed schema, short summaries. Small models handle those well when the task is narrow and the output is validated.',
      },
      { type: 'h2', text: 'Route on task, not on vibes' },
      {
        type: 'p',
        text: 'Define task classes up front — classify, extract, summarise, reason — and map each to a model tier. A gateway such as LiteLLM keeps that mapping in configuration, so the application calls one interface and the routing decision stays reviewable.',
      },
      {
        type: 'ul',
        items: [
          'Route wide, low-risk tasks to a hosted or local SLM.',
          'Escalate to a frontier model only on validation failure or low confidence.',
          'Cap retries so a misconfigured router cannot multiply spend.',
          'Log model, latency and tokens per task class, per tenant.',
        ],
      },
      { type: 'h2', text: 'Fallbacks need a reason to exist' },
      {
        type: 'p',
        text: 'A fallback chain is a quality contract, not a retry loop. Escalate when structured output fails validation, when the SLM abstains, or when the task class is explicitly marked high-risk. Never escalate silently on timeout — that turns a capacity incident into a cost incident.',
      },
      {
        type: 'p',
        text: 'Measure the routing table itself. If the SLM tier handles 70% of traffic at acceptable quality, the frontier bill drops by roughly that share. If it handles 10%, the routing logic is wrong, not the models.',
      },
    ],
  },
];

export function findPost(slug: string | undefined): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
