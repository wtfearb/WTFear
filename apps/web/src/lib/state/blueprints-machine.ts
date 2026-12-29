/**
 * @file Pure State Reducer & Catalog for in-house reference designs (Blueprints)
 * @version 3.0.0
 */

export type BlueprintId = 'ai-triage' | 'saas-portal' | 'event-spine';

export type BlueprintCategory = 'ALL' | 'AI AGENTS' | 'SAAS & PORTALS' | 'SYSTEMS';

export interface BlueprintChecklistStep {
  readonly stepIndex: string;
  readonly title: string;
  readonly specification: string;
  readonly latencyTarget?: string;
}

export interface BlueprintItem {
  readonly id: BlueprintId;
  readonly title: string;
  readonly badge: string;
  readonly category: BlueprintCategory;
  readonly durationLabel: string;
  readonly summary: string;
  readonly problemStatement: string;
  readonly stack: readonly string[];
  readonly verificationGate: string;
  readonly checklist: readonly BlueprintChecklistStep[];
  /** ISO dates. Move `updated` on when the page changes; the page and the sitemap show it. */
  readonly published: string;
  readonly updated: string;
}

export const BLUEPRINT_CATALOG: readonly BlueprintItem[] = [
  {
    id: 'ai-triage',
    published: '2026-11-16',
    updated: '2026-12-29',
    title: 'Governed Support & Ops Triage Agent',
    badge: 'AI AGENTS',
    category: 'AI AGENTS',
    durationLabel: 'Reference design',
    summary: 'A support and incident triage agent designed to answer only with cited sources and to hand unclear cases to a person.',
    problemStatement: 'AI answers without checked sources can give customers or staff the wrong fix.',
    stack: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'PostgreSQL 16 pgvector', 'BM25 RRF', 'OpenTelemetry'],
    verificationGate: 'Design target: a 50-case test set with every answer citing its source (cosine >= 0.85)',
    checklist: [
      {
        stepIndex: '01',
        title: 'Ingress Validation & Guardrails',
        specification: 'Strict Pydantic v2 schemas reject malformed input and check customer tenant signatures before the model is called.',
        latencyTarget: '< 25ms',
      },
      {
        stepIndex: '02',
        title: 'Hybrid Reciprocal Rank Fusion Retrieval',
        specification: 'PostgreSQL 16 combines dense pgvector HNSW cosine similarity (<=>) with ParadeDB BM25 (pg_search) / Lexical FTS (ts_rank_cd) RRF in a single indexed query.',
        latencyTarget: '< 50ms indexed target',
      },
      {
        stepIndex: '03',
        title: 'Confidence & Grounding Verification Gate',
        specification: 'Autonomous resolution only triggers when model confidence >= 0.82 and grounding score >= 0.78 with valid chunk citations; otherwise routes to Slack #ops-escalation.',
        latencyTarget: '< 300ms',
      },
    ],
  },
  {
    id: 'saas-portal',
    published: '2026-11-16',
    updated: '2026-12-29',
    title: 'Multi-Tenant SaaS Portal',
    badge: 'SAAS & PORTALS',
    category: 'SAAS & PORTALS',
    durationLabel: 'Reference design',
    summary: 'High-performance Next.js 15 App Router web application with PostgreSQL Row-Level Security, designed for fast Core Web Vitals.',
    problemStatement: 'Modern B2B portals often suffer from bloated client bundles, clunky multi-tenant authorization leaks, and poor LCP performance.',
    stack: ['Next.js 15 (React 19 RSC)', 'TypeScript 5.7', 'Tailwind CSS v4', 'PostgreSQL 16 RLS', 'Playwright'],
    verificationGate: 'Design target: Playwright security isolation tests + Lighthouse CI performance >= 98',
    checklist: [
      {
        stepIndex: '01',
        title: 'Cryptographic Edge Nonce & Auth Boundary',
        specification: 'Per-request CSP nonce middleware enforces strict XSS prevention while session JWT verifies tenant claims at the edge.',
        latencyTarget: '< 15ms',
      },
      {
        stepIndex: '02',
        title: 'Server-Rendered Multi-Tenant Data Layer',
        specification: 'PostgreSQL 16 RLS policies isolate organization records at the database layer; React Server Components stream UI chunks with fast SSR rendering.',
        latencyTarget: '< 200ms SSR TTFB',
      },
      {
        stepIndex: '03',
        title: 'Zero-JS Semantic Tables & Accessible Drawers',
        specification: 'All pricing, contracts, and telemetry tables render SSR semantic HTML with keyboard-trapped modal dialogs, built toward WCAG 2.2 AA.',
        latencyTarget: '< 50ms',
      },
    ],
  },
  {
    id: 'event-spine',
    published: '2026-11-16',
    updated: '2026-12-29',
    title: 'Event-Driven Sync & Observability Spine',
    badge: 'SYSTEMS',
    category: 'SYSTEMS',
    durationLabel: 'Reference design',
    summary: 'Resilient event-driven ingestion with Cloudflare Workers, Redis Streams, exponential backoff, and dead-letter queue recovery.',
    problemStatement: 'Third-party webhooks and distributed syncing frequently fail due to rate limits and network partitions without reliable replay mechanics.',
    stack: ['Cloudflare Workers', 'Redis Streams', 'FastAPI', 'asyncpg', 'OpenTelemetry', 'BetterStack'],
    verificationGate: 'Design target: k6 load test at 5,000 req/sec + dead-letter replay check',
    checklist: [
      {
        stepIndex: '01',
        title: 'Idempotent Ingress & Sliding Lock',
        specification: 'Cloudflare Worker validates raw HMAC SHA-256 signatures and checks 24h idempotency key cache to prevent replay storms.',
        latencyTarget: '< 12ms',
      },
      {
        stepIndex: '02',
        title: 'Transactional Outbox & Exponential Backoff',
        specification: 'Database events commit atomically with domain payloads; worker queues execute fan-out with jittered exponential retry (attempts 1 to 5).',
        latencyTarget: '< 35ms',
      },
      {
        stepIndex: '03',
        title: 'DLQ Circuit Breaker & One-Command Replay',
        specification: 'Unresolved delivery failures trigger P1 PagerDuty telemetry and can be replayed deterministically via replay_dlq.py CLI.',
        latencyTarget: '< 200ms',
      },
    ],
  },
];

export interface BlueprintsMachineState {
  readonly selectedCategory: BlueprintCategory;
  readonly inspectedBlueprintId: BlueprintId | null;
}

export type BlueprintsMachineAction =
  | { type: 'SELECT_CATEGORY'; category: BlueprintCategory }
  | { type: 'OPEN_DRAWER'; id: BlueprintId }
  | { type: 'CLOSE_DRAWER' };

export const INITIAL_BLUEPRINTS_STATE: BlueprintsMachineState = {
  selectedCategory: 'ALL',
  inspectedBlueprintId: null,
};

export function blueprintsReducer(
  state: BlueprintsMachineState,
  action: BlueprintsMachineAction
): BlueprintsMachineState {
  switch (action.type) {
    case 'SELECT_CATEGORY': {
      if (state.selectedCategory === action.category) {
        return state;
      }
      // Invariant: If a blueprint is currently inspected, but it does NOT belong to the newly selected category (and category is not ALL),
      // we must close the drawer automatically!
      if (state.inspectedBlueprintId) {
        const inspected = BLUEPRINT_CATALOG.find((b) => b.id === state.inspectedBlueprintId);
        if (action.category !== 'ALL' && inspected?.category !== action.category) {
          return {
            selectedCategory: action.category,
            inspectedBlueprintId: null,
          };
        }
      }
      return {
        ...state,
        selectedCategory: action.category,
      };
    }
    case 'OPEN_DRAWER':
      return {
        ...state,
        inspectedBlueprintId: action.id,
      };
    case 'CLOSE_DRAWER':
      return {
        ...state,
        inspectedBlueprintId: null,
      };
    default:
      return state;
  }
}
