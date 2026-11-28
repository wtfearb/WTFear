export interface ComparisonData {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly metaDescription: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly keyMetric: string;
  readonly comparisonTarget: string;
  readonly questionHeading: string;
  readonly answerFirst: string;
  readonly leadDefinition: string;
  readonly keywords: readonly string[];
  readonly tableRows: readonly {
    readonly dimension: string;
    readonly wtfearApproach: string;
    readonly alternativeApproach: string;
  }[];
}

export interface PlaybookSection {
  readonly heading: string;
  readonly content: string;
  readonly codeSnippet?: string;
}

export interface PlaybookData {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly metaDescription: string;
  readonly summary: string;
  readonly targetLatency: string;
  readonly stack: readonly string[];
  readonly questionHeading: string;
  readonly answerFirst: string;
  readonly definitionLead: string;
  readonly keywords: readonly string[];
  readonly sections: readonly PlaybookSection[];
}

export const COMPARISONS: Record<string, ComparisonData> = {
  'traditional-dev-agencies': {
    slug: 'traditional-dev-agencies',
    title: 'WTFearB vs. Traditional Dev Agencies & Consultancies',
    shortTitle: 'WTFearB vs Traditional Dev Agencies',
    metaDescription:
      'Quantitative architectural comparison between WTFearB rapid 2-week engineering sprints and traditional dev shop retainers.',
    subtitle:
      'Why senior engineering pods with CI-blocking eval gates outperform 6-month agency retainers.',
    summary:
      'Contrast fixed-price 2-week sprints and 100% Day-1 client GitHub ownership against open-ended hourly retainers and off-shore contractor delegation.',
    keyMetric: '14-Day Delivery vs. 6-Month Retainers',
    comparisonTarget: 'Traditional Dev Agencies & Consultancies',
    questionHeading:
      'When should an organization choose WTFearB over a traditional development agency?',
    answerFirst:
      'Engaging WTFearB outperforms traditional development agencies when production reliability, architectural rigor, and rapid velocity matter. Traditional consultancies assign junior contractors behind account managers under open-ended hourly retainers. WTFearB embeds principal systems engineers directly into your repository using fixed 14-day sprints, automated evaluation harnesses, and 100% Day-1 code ownership.',
    leadDefinition:
      'WTFearB operates as a senior systems engineering studio that delivers fixed-price 2-week sprints with 100% IP ownership, contrasting with traditional agencies that bill hourly retainers with junior contractor handoffs.',
    keywords: [
      'WTFearB vs agencies',
      'custom AI engineering studio',
      'fixed-scope sprints',
      'CI evaluation gates',
    ],
    tableRows: [
      {
        dimension: 'Team Seniority',
        wtfearApproach:
          'Embedded Principal Systems Engineers & Senior Full-Stack Specialists only (Zero junior delegation).',
        alternativeApproach:
          'Senior pitches the client, junior off-shore contractors write the code.',
      },
      {
        dimension: 'Delivery Cadence',
        wtfearApproach:
          'Deterministic 14-day sprint with Day-7 live staging demo and Day-14 production cutover.',
        alternativeApproach:
          '3 to 6 month waterfall cycles with bloated sprint planning and shifting delivery dates.',
      },
      {
        dimension: 'AI Governance & Hallucination Gate',
        wtfearApproach:
          '50-case CI-blocking golden eval harness, 100% citation precision, pgvector + BM25 RRF.',
        alternativeApproach:
          'Basic OpenAI wrapper with uncontrolled prompting, zero grounding metrics, and silent hallucination risk.',
      },
      {
        dimension: 'IP & Code Ownership',
        wtfearApproach:
          '100% client GitHub organization ownership from commit #1 and portable standard-stack code.',
        alternativeApproach:
          'Proprietary internal frameworks, delayed repository transfers, or licensing retainers.',
      },
      {
        dimension: 'Pricing Model',
        wtfearApproach:
          'Transparent, milestone-scoped engagements confirmed after discovery and architecture review.',
        alternativeApproach:
          'Open-ended hourly time & materials ($150-$250/hr) with scope creep incentives.',
      },
    ],
  },
  'in-house-hiring': {
    slug: 'in-house-hiring',
    title: 'WTFearB Engineering Pod vs. In-House Full-Time Hiring',
    shortTitle: 'WTFearB vs In-House Senior Hiring',
    metaDescription:
      'Cost, time-to-production, and risk comparison between hiring full-time AI engineers vs engaging a dedicated WTFearB engineering pod.',
    subtitle:
      'How to bypass the 4-month hiring lag and ship production AI agents this sprint.',
    summary:
      'Compare an immediate embedded senior pod against $65k recruiting fees, 120-day recruiting lags, and full-time equity/severance overhead.',
    keyMetric: '$0 Recruiting Lag vs. 120 Days Sourcing',
    comparisonTarget: 'In-House Full-Time Hiring',
    questionHeading:
      'How does an embedded WTFearB pod compare to hiring full-time AI engineers in-house?',
    answerFirst:
      'A WTFearB embedded engineering pod beats full-time hiring when shipping production AI architectures cannot wait four months for recruiting loops. Full-time sourcing incurs heavy agency fees, multi-month onboarding lags, and permanent payroll commitments. WTFearB commits production TypeScript, Python, and PostgreSQL code from Day 1 with flexible sprint renewal.',
    leadDefinition:
      'A WTFearB Dedicated Engineering Pod provides immediate day-1 senior execution with transparent, milestone-scoped engagements confirmed after discovery and architecture review, eliminating recruiting overhead and multi-month hiring delays.',
    keywords: [
      'embedded engineering pod',
      'in-house hiring alternative',
      'principal systems engineers',
      'AI sprint delivery',
    ],
    tableRows: [
      {
        dimension: 'Time to First Production Commit',
        wtfearApproach:
          'Day 1: Repo cloned, CI pipeline wired, initial contracts committed.',
        alternativeApproach:
          '90 to 120 days average recruiter sourcing, interview loops, and 2-week notice period.',
      },
      {
        dimension: 'Upfront Recruiting & Headhunter Cost',
        wtfearApproach:
          '$0 recruiting overhead. Immediate kickoff upon SOW countersignature.',
        alternativeApproach:
          '$35,000 - $65,000 in agency headhunter fees (20-25% base salary).',
      },
      {
        dimension: 'All-In Monthly Burn',
        wtfearApproach:
          'Transparent, milestone-scoped engagements confirmed after discovery and architecture review.',
        alternativeApproach:
          '$45,000+ / month for equivalent 2 senior US/EU engineers (salary + equity + healthcare + payroll tax).',
      },
      {
        dimension: 'Architecture Specialization',
        wtfearApproach:
          'Battle-tested patterns: pgvector HNSW, BM25 RRF, Pydantic v2 gates, and Next.js 15 RSC ready to deploy.',
        alternativeApproach:
          'Months spent researching vector architectures and discovering production failure modes from scratch.',
      },
      {
        dimension: 'Flexibility & Commitment',
        wtfearApproach:
          'Sprint-to-sprint or monthly renewal. Pause or scale velocity as roadmap demands.',
        alternativeApproach:
          'Long-term severance, equity dilution, and full-time organizational overhead.',
      },
    ],
  },
  'no-code-wrappers': {
    slug: 'no-code-wrappers',
    title: 'WTFearB Custom Systems vs. No-Code AI Wrappers',
    shortTitle: 'WTFearB vs No-Code AI Wrappers',
    metaDescription:
      'Architectural comparison between WTFearB governed code-first systems and brittle no-code AI tools like Zapier, Bubble, and Make.',
    subtitle:
      'Why mission-critical production workflows require code-governed schemas, vector indexing, and CI test harnesses.',
    summary:
      'See why production systems require PostgreSQL RLS, pgvector HNSW hybrid search, and Pydantic validation over brittle Zapier or Bubble scripts.',
    keyMetric: 'Indexed Hybrid SQL Code vs. Multi-Second Wrappers',
    comparisonTarget: 'No-Code AI Wrappers & DIY Tools',
    questionHeading:
      'Why do mission-critical workflows outgrow no-code automation wrappers?',
    answerFirst:
      'Choose custom engineered software over no-code AI wrappers whenever applications handle sensitive tenant data, complex branching workflows, or deterministic SLAs. Visual tools like Zapier and Bubble introduce hidden multi-second webhook latency, per-task margin penalties, and zero schema validation. WTFearB ships owned Next.js, FastAPI, and PostgreSQL systems under CI control.',
    leadDefinition:
      'WTFearB engineers custom production systems with deterministic Pydantic schemas and private database indexing, unlike no-code wrappers that suffer from silent failures, rate limits, and unverified outputs.',
    keywords: [
      'custom software vs no-code',
      'PostgreSQL RLS',
      'Pydantic v2 validation',
      'production workflow engineering',
    ],
    tableRows: [
      {
        dimension: 'Data Governance & Multi-Tenancy',
        wtfearApproach:
          'PostgreSQL 16 Row-Level Security (RLS) and cryptographic tenant isolation in your private cloud.',
        alternativeApproach:
          'Shared multi-tenant databases on proprietary third-party platforms with zero audit trail.',
      },
      {
        dimension: 'Hallucination Prevention',
        wtfearApproach:
          'Pydantic v2 validation gates, 50-case CI golden eval suite, and 100% citation precision requirements.',
        alternativeApproach:
          'Unchecked model output piped directly into customer apps; zero automated grounding verification.',
      },
      {
        dimension: 'Latency & Reliability',
        wtfearApproach:
          'Single-query pgvector + BM25 search (< 50ms indexed target), fast edge webhook intake, and automated DLQ replay.',
        alternativeApproach:
          'Chained HTTP webhooks with 3,000-8,000ms latency and silent failure drops during outages.',
      },
      {
        dimension: 'Source Code & Extensibility',
        wtfearApproach:
          '100% standard TypeScript & Python code in your GitHub repository. Zero platform lock-in.',
        alternativeApproach:
          'Proprietary visual workflows that cannot be version-controlled, branched, or audited in Git.',
      },
      {
        dimension: 'Cost at Scale',
        wtfearApproach:
          'Predictable serverless compute costs ($20-$100/mo) without per-execution markup penalties.',
        alternativeApproach:
          'Punitive per-task billing that scales exponentially as volume increases.',
      },
    ],
  },
  'custom-ai-agents-vs-nocode-wrappers': {
    slug: 'custom-ai-agents-vs-nocode-wrappers',
    title: 'Custom Multi-Agent AI Systems vs. No-Code Agent Builders',
    shortTitle: 'Custom AI Agents vs No-Code Wrappers',
    metaDescription:
      'Compare governed multi-agent Python systems with Pydantic v2 schema gates against no-code wrappers for latency and auditability.',
    subtitle:
      'Architecting deterministic agent state machines with confidence gates and regression testing instead of visual prompt chains.',
    summary:
      'Evaluate custom FastAPI & Pydantic v2 multi-agent runtimes against drag-and-drop AI builder wrappers across state replay, citation verification, and failure containment.',
    keyMetric: 'Schema-Enforced Agents vs. Silent Drift',
    comparisonTarget: 'No-Code Agent Builders & Prompt Wrappers',
    questionHeading:
      'When should teams build custom governed AI agents instead of using no-code builders?',
    answerFirst:
      'Custom multi-agent architectures defeat no-code wrappers once workflows require deterministic JSON contracts, tenant isolation, or auditable escalation gates. Drag-and-drop prompt builders conceal model failures, block real automated testing, and trap logic in proprietary UIs. WTFearB builds Python FastAPI agent runtimes with Pydantic v2 schema validators and 50-case CI eval suites.',
    leadDefinition:
      'Custom governed AI agent runtimes separate retrieval, schema enforcement, confidence scoring, and human escalation into testable Python modules under full source control.',
    keywords: [
      'custom AI agents vs no-code',
      'multi-agent orchestration',
      'Pydantic v2 schema gates',
      'governed agent runtime',
    ],
    tableRows: [
      {
        dimension: 'Tool Calling & Output Contracts',
        wtfearApproach:
          'Strict Pydantic v2 validators enforcing typed arguments, enum transitions, and verified source citations before committing side effects.',
        alternativeApproach:
          'Best-effort JSON mode prompts prone to silent key omissions and brittle regex cleanup downstream.',
      },
      {
        dimension: 'Regression & Evaluation Gate',
        wtfearApproach:
          'Deterministic pytest + golden dataset evaluation harness blocking pull requests when grounding or routing accuracy drops.',
        alternativeApproach:
          'Manual click-testing in a visual canvas with zero repeatability across model updates.',
      },
      {
        dimension: 'Confidence & Human Escalation',
        wtfearApproach:
          'Explicit abstention thresholds routing ambiguous or high-stakes actions cleanly into operator triage queues.',
        alternativeApproach:
          'Opaque retry loops that either stall indefinitely or fabricate answers to end users.',
      },
      {
        dimension: 'Observability & Replay',
        wtfearApproach:
          'Full span traces capturing retrieved chunk IDs, token budgets, latency per step, and idempotent replay keys.',
        alternativeApproach:
          'Truncated black-box execution logs locked inside a vendor billing dashboard.',
      },
      {
        dimension: 'Model Portability',
        wtfearApproach:
          'Typed provider adapters supporting frontier APIs or private vLLM weights with zero workflow rewrite.',
        alternativeApproach:
          'Platform lock-in to vendor-curated model connectors and artificial rate throttles.',
      },
    ],
  },
  'sovereign-voice-ai-vs-per-minute-apis': {
    slug: 'sovereign-voice-ai-vs-per-minute-apis',
    title: 'Sovereign Voice AI Pipelines vs. Per-Minute Voice APIs',
    shortTitle: 'Sovereign Voice AI vs Per-Minute APIs',
    metaDescription:
      'Compare sovereign WebRTC Voice AI pipelines using LiveKit and SIP trunks against commercial per-minute APIs on cost and privacy.',
    subtitle:
      'Owning your real-time audio turn-taking, VAD barge-in loop, and SIP telephony stack without recurring wrapper tax.',
    summary:
      'Contrast self-hosted LiveKit WebRTC, streaming VAD, and direct SIP trunk pipelines against commercial voice SaaS platforms on unit cost, turn latency, and PII sovereignty.',
    keyMetric: 'Direct Cloud Compute vs. Per-Minute SaaS Tax',
    comparisonTarget: 'Commercial Per-Minute Voice APIs',
    questionHeading:
      'When does sovereign Voice AI outperform commercial per-minute voice APIs?',
    answerFirst:
      'Sovereign Voice AI outperforms commercial per-minute APIs once monthly call volume scales or data residency mandates self-hosted media streams. Third-party voice wrappers charge steep recurring minute markups while hiding pipeline latency. WTFearB deploys LiveKit WebRTC, Faster-Whisper STT, VAD barge-in detection, and direct SIP trunks under your cloud ownership.',
    leadDefinition:
      'A Sovereign Voice AI architecture runs WebRTC/SIP media transport, speech-to-text, LLM tool execution, and streaming synthesis directly inside client-owned infrastructure.',
    keywords: [
      'sovereign voice AI',
      'LiveKit WebRTC SIP',
      'voice agent unit economics',
      'streaming VAD barge-in',
    ],
    tableRows: [
      {
        dimension: 'Media & PII Data Residency',
        wtfearApproach:
          'Audio streams terminate on private LiveKit media nodes with encrypted recordings stored in client S3/Postgres buckets.',
        alternativeApproach:
          'Customer audio traverses multi-tenant third-party servers with external vendor retention policies.',
      },
      {
        dimension: 'Turn-Taking & Barge-In Control',
        wtfearApproach:
          'Tuned Silero VAD and streaming cancellation halts synthesis within milliseconds on caller interruption.',
        alternativeApproach:
          'Coarse endpointing defaults creating awkward conversational overlaps and robotic turn pauses.',
      },
      {
        dimension: 'CRM & ERP Tool Execution',
        wtfearApproach:
          'Direct sub-50ms internal network calls into billing, calendar, and PostgreSQL state during active speech.',
        alternativeApproach:
          'Public webhook hops through external orchestrators introducing compounding round-trip jitter.',
      },
      {
        dimension: 'Unit Economics at Scale',
        wtfearApproach:
          'Raw carrier SIP minutes plus elastic container compute with zero per-minute SaaS margin markup.',
        alternativeApproach:
          'Fixed $0.08-$0.20+ per-minute platform surcharges compressing gross margin as call volume grows.',
      },
      {
        dimension: 'Extensibility & Model Choice',
        wtfearApproach:
          'Hot-swap STT (Whisper/Deepgram), reasoning models, or custom cloned voices independently in code.',
        alternativeApproach:
          'Restricted to bundled voices and preset prompt templates exposed by the wrapper API.',
      },
    ],
  },
};

export const COMPARISON_LIST: readonly ComparisonData[] = Object.values(COMPARISONS);

export const PLAYBOOKS: Record<string, PlaybookData> = {
  'governed-rag-evaluation-harness': {
    slug: 'governed-rag-evaluation-harness',
    title:
      'Playbook: Eliminating Hallucinations in Production RAG with Pydantic v2 & Golden Evals',
    shortTitle: 'Governed RAG Evaluation Harness Guide',
    metaDescription:
      'Step-by-step engineering playbook for building deterministic RAG governance, Reciprocal Rank Fusion, and CI-blocking 50-case evaluation suites.',
    summary:
      'A principal engineer guide to building zero-hallucination agentic retrieval systems in Python 3.12, FastAPI, and PostgreSQL 16.',
    targetLatency: 'Retriever < 50ms indexed, Orchestrator < 1,400ms',
    stack: ['Python 3.12', 'Pydantic v2', 'FastAPI', 'Golden Eval Harness', 'Astral uv'],
    questionHeading:
      'How do you guarantee zero unverified hallucinations in a production RAG pipeline?',
    answerFirst:
      'Eliminate production RAG hallucinations by pairing strict Pydantic v2 egress validators with a deterministic CI-blocking golden evaluation suite. Every autonomous agent answer must cite at least one verified retrieved chunk identifier and pass minimum confidence and grounding gates. Any PR dropping citation precision below 100% fails automatically before release.',
    definitionLead:
      'A Governed RAG Evaluation Harness is a CI/CD-blocking testing architecture that enforces 100% citation precision and cosine similarity >= 0.85 across a deterministic suite of golden test cases before production deployment.',
    keywords: [
      'governed RAG',
      'Pydantic v2 validators',
      'golden evaluation harness',
      'zero hallucination AI',
    ],
    sections: [
      {
        heading: '1. The Root Cause of Production RAG Failures',
        content:
          'Most production RAG systems fail because they treat LLMs as deterministic compute engines rather than probabilistic pattern matchers. Without strict schema validation at both ingress and egress, models hallucinate parameters, invent citations, or attempt to resolve out-of-domain edge cases autonomously.',
      },
      {
        heading: '2. Enforcing Strict Egress Citations with Pydantic v2',
        content:
          'By leveraging Pydantic v2 model validators, any response marked as RESOLVED_AUTONOMOUSLY is checked against the set of retrieved chunk IDs. If the model cites zero chunks, or cites a chunk ID not present in the retrieval payload, the validator rejects the response and reroutes to human triage.',
        codeSnippet: `@model_validator(mode="after")
def verify_autonomous_citations(self) -> Self:
    if self.status == AgentStatus.RESOLVED_AUTONOMOUSLY:
        if not self.cited_chunk_ids:
            raise ValueError("RESOLVED_AUTONOMOUSLY requires at least 1 verified citation")
        if self.confidence_score < 0.82 or self.grounding_score < 0.78:
            raise ValueError("Confidence or grounding below minimum threshold")
    return self`,
      },
      {
        heading: '3. CI-Blocking Golden Evaluation Harness',
        content:
          'Do not rely on ad-hoc manual testing. Curate 50 historical edge cases spanning high-grounding requests, adversarial prompt injections, and borderline ambiguity cases. Execute this suite in GitHub Actions using Astral uv to fail any PR that degrades citation precision below 100%.',
      },
    ],
  },
  'postgres-rls-pgvector-hybrid-search': {
    slug: 'postgres-rls-pgvector-hybrid-search',
    title: 'Playbook: PostgreSQL 16 RLS + pgvector HNSW Hybrid BM25 Search',
    shortTitle: 'Postgres RLS & pgvector Hybrid Search',
    metaDescription:
      'Complete guide for pgvector HNSW and lexical BM25 search in PostgreSQL 16 with Row-Level Security and Reciprocal Rank Fusion.',
    summary:
      'Architecting single-query multi-tenant hybrid search without external vector database dependencies or synchronization drift.',
    targetLatency: 'p95 query latency < 50ms indexed across partitioned chunks',
    stack: ['PostgreSQL 16', 'pgvector', 'HNSW', 'BM25 RRF', 'Row-Level Security'],
    questionHeading:
      'Why combine pgvector HNSW with PostgreSQL Row-Level Security in one database?',
    answerFirst:
      'Co-locating embeddings inside PostgreSQL 16 alongside relational tenant tables eliminates sync drift between primary databases and external vector stores. By pairing HNSW vector indexes with GIN lexical indexes and Row-Level Security policies inside a single transaction, queries enforce cryptographic tenant isolation with single-query indexed p95 latency (< 50ms target).',
    definitionLead:
      'PostgreSQL 16 Hybrid Search combines pgvector HNSW cosine distance with ParadeDB BM25 (pg_search) / Lexical FTS (ts_rank_cd) RRF inside a single transaction secured by Row-Level Security (RLS).',
    keywords: [
      'PostgreSQL 16 RLS',
      'pgvector HNSW',
      'hybrid BM25 search',
      'multi-tenant RAG',
    ],
    sections: [
      {
        heading: '1. Why Co-Locating Vectors in PostgreSQL Prevents State Drift',
        content:
          'External vector databases introduce synchronization lag, split-brain consistency bugs, and duplicate access control implementations. By keeping vector embeddings in PostgreSQL 16 alongside relational tenant records, Row-Level Security automatically guarantees that an organization can never retrieve chunks outside its security perimeter.',
      },
      {
        heading: '2. Production HNSW & GIN Index Provisioning',
        content:
          'Provision an HNSW index with m = 16 and ef_construction = 64 for fast indexed cosine distance searches (<=>), paired with a STORED tsvector column and GIN index for lexical search.',
        codeSnippet: `CREATE INDEX idx_knowledge_chunks_hnsw 
    ON knowledge_chunks USING hnsw (embedding vector_cosine_ops)
    WITH (m = 16, ef_construction = 64);

CREATE INDEX idx_knowledge_chunks_tsv 
    ON knowledge_chunks USING gin (search_tsv);`,
      },
      {
        heading: '3. Reciprocal Rank Fusion (RRF) SQL Query',
        content:
          'Execute both vector and text searches in CTEs with a 60-rank constant, combining dense semantic search with exact keyword matching in a single network round-trip.',
      },
    ],
  },
  'hybrid-rag-pgvector-paradedb-bm25': {
    slug: 'hybrid-rag-pgvector-paradedb-bm25',
    title: 'Playbook: Hybrid RAG with pgvector HNSW & ParadeDB BM25 Fusion',
    shortTitle: 'Hybrid RAG: pgvector + ParadeDB BM25',
    metaDescription:
      'Production engineering playbook for single-query hybrid retrieval combining pgvector HNSW vectors and ParadeDB BM25 lexical ranking.',
    summary:
      'Fusing dense cosine embeddings with true BM25 term-frequency scoring inside one PostgreSQL CTE transaction for precision enterprise retrieval.',
    targetLatency: 'Hybrid RRF retrieval < 42ms p95',
    stack: ['PostgreSQL 16', 'pgvector', 'ParadeDB pg_search', 'Reciprocal Rank Fusion', 'Python 3.12'],
    questionHeading:
      'Why does Hybrid RAG need both pgvector embeddings and ParadeDB BM25 ranking?',
    answerFirst:
      'Combine dense pgvector HNSW embeddings with ParadeDB BM25 lexical scoring via Reciprocal Rank Fusion inside one PostgreSQL query. Pure vector search misses exact SKU codes, error identifiers, and statutory citations, whereas pure keyword search misses semantic intent. Single-transaction RRF fuses both ranked lists without external vector database synchronization lag.',
    definitionLead:
      'Hybrid RAG executes dense cosine similarity and BM25 inverted-index retrieval in parallel PostgreSQL CTEs and merges candidate chunks using k=60 Reciprocal Rank Fusion.',
    keywords: [
      'ParadeDB BM25',
      'pgvector HNSW RRF',
      'Reciprocal Rank Fusion SQL',
      'enterprise hybrid search',
    ],
    sections: [
      {
        heading: '1. Resolving Exact Identifiers Alongside Semantic Meaning',
        content:
          'Dense embeddings compress sentences into semantic neighborhoods, which degrades exact matching on invoice numbers, API error codes, or regulatory clause identifiers. Combining pgvector HNSW with ParadeDB BM25 preserves literal token precision while recovering paraphrased conceptual matches.',
      },
      {
        heading: '2. Single-Query Reciprocal Rank Fusion CTE',
        content:
          'Merge top-K dense results and top-K BM25 results natively in SQL using RRF scoring (1.0 / (60 + rank)). Using k = 60 prevents either ranker from dominating score outliers while keeping query planning in a single DB round-trip.',
        codeSnippet: `WITH semantic AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY embedding <=> $1) AS r
  FROM knowledge_chunks
  WHERE tenant_id = current_setting('app.tenant_id')::uuid
  ORDER BY embedding <=> $1 LIMIT 40
),
lexical AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY paradedb.score(id) DESC) AS r
  FROM knowledge_chunks
  WHERE knowledge_chunks @@@ $2
  LIMIT 40
)
SELECT COALESCE(s.id, l.id) AS chunk_id,
       COALESCE(1.0 / (60 + s.r), 0.0) + COALESCE(1.0 / (60 + l.r), 0.0) AS rrf_score
FROM semantic s
FULL OUTER JOIN lexical l ON s.id = l.id
ORDER BY rrf_score DESC LIMIT 12;`,
      },
      {
        heading: '3. Deterministic Grounding Window & Rerank Gate',
        content:
          'Feed only the fused top-12 chunks plus byte-offset metadata into the FastAPI orchestrator. Reject answers when maximum normalized fusion rank and token overlap fall below threshold rather than padding prompts with low-signal filler chunks.',
      },
    ],
  },
  'multi-agent-confidence-gates-escalation': {
    slug: 'multi-agent-confidence-gates-escalation',
    title: 'Playbook: Multi-Agent Confidence Gates & Human Escalation Loops',
    shortTitle: 'Multi-Agent Confidence & Escalation',
    metaDescription:
      'Design deterministic confidence thresholds, citation verification, and human-in-the-loop escalation queues for multi-agent AI workflows.',
    summary:
      'Preventing silent AI mistakes with finite-state orchestration, calibrated abstention gates, and auditable operator handoff queues.',
    targetLatency: 'Routing gate < 18ms, full audit trace persisted',
    stack: ['Python 3.12', 'Pydantic v2', 'FastAPI', 'PostgreSQL Outbox', 'OpenTelemetry'],
    questionHeading:
      'How do confidence gates prevent unverified actions in multi-agent systems?',
    answerFirst:
      'Production multi-agent workflows prevent costly autonomous errors by separating intent routing, tool execution, confidence scoring, and human escalation into typed state transitions. Rather than letting prompts return unverified prose, Pydantic v2 output contracts score grounding evidence against retrieved sources and route ambiguous requests directly into an auditable operator triage queue.',
    definitionLead:
      'Deterministic multi-agent governance constrains state transitions with explicit grounding floors, schema invariants, and non-blocking human review queues.',
    keywords: [
      'multi-agent confidence gates',
      'human-in-the-loop escalation',
      'AI abstention design',
      'deterministic agent FSM',
    ],
    sections: [
      {
        heading: '1. Separating Retrieval Confidence from Generative Fluency',
        content:
          'Language models produce confident prose even when retrieved evidence is missing or contradictory. Bind execution permissions to external verification signals — chunk citation count, schema adherence, and business policy assertions — never raw prose tone.',
      },
      {
        heading: '2. Finite-State Escalation Contract',
        content:
          'Every agent turn resolves to an explicit enum state (`RESOLVED_AUTONOMOUSLY`, `ESCALATE_HUMAN`, or `ABSTAIN_INSUFFICIENT_EVIDENCE`). Financial mutations or policy exceptions force operator approval regardless of model confidence.',
        codeSnippet: `class EscalationPolicy(BaseModel):
    decision: Literal["RESOLVED_AUTONOMOUSLY", "ESCALATE_HUMAN", "ABSTAIN"]
    grounding_score: float = Field(ge=0.0, le=1.0)
    confidence_score: float = Field(ge=0.0, le=1.0)
    cited_chunk_ids: list[str]
    escalation_reason: str | None = None

    @model_validator(mode="after")
    def gate_execution(self) -> Self:
        if self.decision == "RESOLVED_AUTONOMOUSLY":
            if self.confidence_score < 0.85 or self.grounding_score < 0.80 or not self.cited_chunk_ids:
                raise ValueError("Autonomous execution rejected by confidence gate")
        return self`,
      },
      {
        heading: '3. Closed-Loop Operator Feedback into Golden Evals',
        content:
          'When operators resolve an escalated ticket, snapshot the input, retrieved context, and corrected decision directly into the regression corpus so edge cases harden future model rollouts automatically.',
      },
    ],
  },
  'replacing-legacy-erp-nextjs-postgres': {
    slug: 'replacing-legacy-erp-nextjs-postgres',
    title: 'Playbook: Replacing Legacy ERPs with Next.js 15 & PostgreSQL 16',
    shortTitle: 'Replacing Legacy ERP with Next.js 15',
    metaDescription:
      'Zero-downtime strangler-fig playbook for migrating fragile legacy ERPs to typed Next.js 15 App Router, FastAPI, and PostgreSQL 16.',
    summary:
      'Decommissioning monolithic legacy resource planners via incremental strangler-fig boundaries, immutable ledgers, and shadow verification.',
    targetLatency: 'ERP mutations < 65ms ACID commit',
    stack: ['Next.js 15', 'TypeScript 5.7', 'PostgreSQL 16', 'Drizzle ORM', 'Redis Outbox'],
    questionHeading:
      'How do enterprises replace legacy ERPs without halting daily operations?',
    answerFirst:
      'Replace brittle legacy ERPs without halting live billing or inventory operations by applying a transactional strangler-fig migration pattern. Dual-write boundary adapters stream invoices and ledger events into typed PostgreSQL 16 schemas and Next.js 15 App Router interfaces, validating double-entry trial balances in shadow mode before cutting traffic module by module.',
    definitionLead:
      'Strangler-fig ERP modernization isolates high-friction operational domains behind typed adapters, runs parallel ledger reconciliation, and retires legacy modules deterministically.',
    keywords: [
      'legacy ERP modernization',
      'strangler-fig migration',
      'Next.js 15 enterprise ERP',
      'PostgreSQL double-entry ledger',
    ],
    sections: [
      {
        heading: '1. Avoiding Big-Bang ERP Cutover Failures',
        content:
          'Monolithic multi-year rewrites stall because legacy accounting rules live implicitly inside undocumented stored procedures and spreadsheet macros. Carve out bounded workflows first — invoice reconciliation, purchase orders, or inventory ledger events — behind strict API contracts.',
      },
      {
        heading: '2. Append-Only Double-Entry Ledger Constraints',
        content:
          'Represent monetary movements in PostgreSQL 16 using immutable debit/credit journal lines checked by database constraints and idempotency keys rather than mutable balance integers.',
        codeSnippet: `CREATE TABLE ledger_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key TEXT UNIQUE NOT NULL,
  account_id UUID NOT NULL,
  amount_minor BIGINT NOT NULL CHECK (amount_minor <> 0),
  direction TEXT NOT NULL CHECK (direction IN ('DEBIT', 'CREDIT')),
  posted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
      },
      {
        heading: '3. Shadow Parity Verification Before Switchover',
        content:
          'Stream production events into both systems during a controlled shadow window. Automate nightly SQL reconciliation diffs across trial balances and inventory counts; flip primary write ownership only after zero discrepancy days.',
      },
    ],
  },
  'multi-tenant-b2b-saas-rls': {
    slug: 'multi-tenant-b2b-saas-rls',
    title: 'Playbook: Multi-Tenant B2B SaaS Isolation with PostgreSQL RLS',
    shortTitle: 'Multi-Tenant B2B SaaS with PG RLS',
    metaDescription:
      'Enforce cryptographic multi-tenant isolation in B2B SaaS using PostgreSQL Row-Level Security, transaction GUCs, and typed APIs.',
    summary:
      'Engineering defense-in-depth tenant boundaries at the PostgreSQL kernel level so cross-organization data leaks are structurally impossible.',
    targetLatency: 'Tenant policy evaluation < 1ms index overhead',
    stack: ['PostgreSQL 16 RLS', 'Next.js 15', 'Drizzle ORM', 'FastAPI', 'RBAC'],
    questionHeading:
      'How do you structurally prevent cross-tenant data leaks in B2B SaaS platforms?',
    answerFirst:
      'Enforce breach-proof B2B SaaS multi-tenancy at the database engine layer using PostgreSQL Row-Level Security policies bound to per-request transaction variables. Instead of relying solely on developer-supplied WHERE filters across dozens of endpoints, connection wrappers execute SET LOCAL app.tenant_id so PostgreSQL automatically isolates every SQL and vector query per organization.',
    definitionLead:
      'PostgreSQL Row-Level Security binds every table read, write, and vector search to a verified transaction-scoped tenant context enforced unconditionally inside the database engine.',
    keywords: [
      'PostgreSQL Row-Level Security',
      'multi-tenant B2B SaaS architecture',
      'SET LOCAL tenant_id',
      'SaaS database isolation',
    ],
    sections: [
      {
        heading: '1. Why Application-Layer WHERE Clauses Eventually Leak',
        content:
          'Manual tenant_id filtering inside ORM queries fails whenever a new developer joins a codebase, writes a reporting aggregation, or builds a background cron worker that forgets one predicate. Enforcing isolation in PostgreSQL guarantees zero bypass across SQL paths.',
      },
      {
        heading: '2. Transaction-Scoped RLS Policy & Connection Wrapper',
        content:
          'Use non-superuser application roles with `FORCE ROW LEVEL SECURITY` enabled on tenant tables, paired with `SET LOCAL` inside connection pool transactions so pooled connections never bleed state across requests.',
        codeSnippet: `ALTER TABLE tenant_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_records FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON tenant_records
  USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
  WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);`,
      },
      {
        heading: '3. Indexing Tenant Predicates for Predictable Scale',
        content:
          'Lead composite B-Tree indexes with `(tenant_id, created_at DESC)` and partition pgvector queries cleanly so RLS policy enforcement accelerates query plans via partition pruning rather than sequential scanning.',
      },
    ],
  },
};

export const PLAYBOOKS_LIST: readonly PlaybookData[] = Object.values(PLAYBOOKS);
