/**
 * Comparisons (/compare) and technical guides (/insights).
 *
 * Rules for this file (CLAUDE.md section 1):
 * - No invented numbers, prices, timelines, guarantees or claims about who works here.
 *   Every project is priced by its scope and agreed on a call; the client owns
 *   the code, the data and the accounts, and the agreement says so.
 * - Comparisons are fair: they say when the other option is the better fit.
 * - Technical guides give advice. Thresholds in code are examples to tune, not results.
 *
 * `src/__tests__/aeo-catalog-claims.test.ts` fails the build if banned claims come back.
 */

export interface ComparisonData {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly metaDescription: string;
  readonly subtitle: string;
  readonly summary: string;
  /** One plain sentence: the short answer. */
  readonly inShort: string;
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
  /** ISO date the page was last reviewed. */
  readonly updated: string;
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
  /** Who the guide is written for, in one line. */
  readonly forWho: string;
  readonly stack: readonly string[];
  readonly questionHeading: string;
  readonly answerFirst: string;
  readonly definitionLead: string;
  readonly keywords: readonly string[];
  readonly sections: readonly PlaybookSection[];
  /** ISO date the guide was last reviewed. */
  readonly updated: string;
}

const REVIEWED = '2026-12-22';

export const COMPARISONS: Record<string, ComparisonData> = {
  'traditional-dev-agencies': {
    slug: 'traditional-dev-agencies',
    title: 'WTFearB or a traditional development agency?',
    shortTitle: 'WTFearB vs a traditional agency',
    metaDescription:
      'How working with WTFearB compares with a traditional development agency: scope, pricing, progress, handover and support, in plain words.',
    subtitle: 'What to check before you pick who builds your product.',
    summary:
      'Both can build your product. The difference is in how scope is agreed, how you see progress and what happens after launch.',
    inShort:
      'Choose the partner whose way of scoping, showing progress and supporting you after launch fits how you work.',
    comparisonTarget: 'A traditional development agency',
    questionHeading: 'When does WTFearB fit better than a traditional agency?',
    answerFirst:
      'WTFearB fits when you want to start from a business problem, agree the scope and price on a call before any work starts, and keep the same team after launch for support. A larger agency can fit better when you need a big team at once, many specialist roles in-house, or a long list of past clients in your industry.',
    leadDefinition:
      'WTFearB is a business development partner in Hyderabad, India, that builds AI automations, AI agents, websites, apps and management systems, and supports them after launch. Each project is priced by its scope and agreed on a call.',
    keywords: [
      'WTFearB vs development agency',
      'choosing a software agency',
      'AI automation agency India',
      'software development partner',
    ],
    tableRows: [
      {
        dimension: 'Where it starts',
        wtfearApproach:
          'Your business problem, in plain words. We listen first, then suggest what to build.',
        alternativeApproach:
          'Often a written specification or a sales process before you meet the people who build.',
      },
      {
        dimension: 'Scope and price',
        wtfearApproach:
          'Priced by the scope of your project and agreed on a call before any work starts.',
        alternativeApproach:
          'Varies: fixed quotes, hourly billing or monthly retainers. Ask how changes are priced.',
      },
      {
        dimension: 'Seeing progress',
        wtfearApproach:
          'Regular demos and access to the work as it grows, so nothing is a surprise at the end.',
        alternativeApproach: 'Depends on the agency. Ask how often you will see working software.',
      },
      {
        dimension: 'Code and ownership',
        wtfearApproach:
          'You own the code, the data and the accounts. The agreement says so before work starts.',
        alternativeApproach: 'Check the contract for who owns the code and when it is handed over.',
      },
      {
        dimension: 'After launch',
        wtfearApproach:
          'Maintenance and improvement is a stage of every project, not an extra conversation.',
        alternativeApproach: 'Often a separate support contract, sometimes with a different team.',
      },
    ],
    updated: '2026-12-29',
  },
  'in-house-hiring': {
    slug: 'in-house-hiring',
    title: 'WTFearB or hiring your own developers?',
    shortTitle: 'WTFearB vs hiring in-house',
    metaDescription:
      'When to work with WTFearB and when to hire your own developers: speed to start, cost commitment, the skills you need and long-term ownership.',
    subtitle: 'A partner for the build, a team for the long run, or both.',
    summary:
      'Hiring gives you people who stay. A partner gives you a working start without a hiring process. Many businesses do one, then the other.',
    inShort:
      'Work with a partner to get a first version live; hire when the product needs people working on it every day.',
    comparisonTarget: 'Hiring your own developers',
    questionHeading: 'Should I work with WTFearB or hire developers myself?',
    answerFirst:
      'Work with WTFearB when you need something built and running without first running a hiring process, or when you need a mix of skills one hire would not cover. Hire your own team when the product is your core business and needs people on it every day. We can hand over a documented system to the team you hire later.',
    leadDefinition:
      'WTFearB builds and maintains software for businesses that do not have, or do not yet want, their own development team. Work is priced by scope and agreed on a call.',
    keywords: [
      'agency vs in-house developers',
      'outsource software development',
      'hire developers or agency',
      'build an MVP without a team',
    ],
    tableRows: [
      {
        dimension: 'Getting started',
        wtfearApproach: 'Starts once we have agreed the scope together on a call.',
        alternativeApproach: 'Starts after you find, interview and onboard the right people.',
      },
      {
        dimension: 'Commitment',
        wtfearApproach:
          'Agreed per project. No commitment until the scope is agreed, and support continues as you need it.',
        alternativeApproach: 'Ongoing salaries and the responsibilities of being an employer.',
      },
      {
        dimension: 'Skills',
        wtfearApproach:
          'One partner for AI, web, apps, data and maintenance, so you do not need to hire each role.',
        alternativeApproach: 'You choose exactly who joins, and they learn your business deeply.',
      },
      {
        dimension: 'Knowledge of your business',
        wtfearApproach: 'Built up during each project and written into the handover documents.',
        alternativeApproach: 'Stays inside your company as long as the people stay.',
      },
      {
        dimension: 'Later on',
        wtfearApproach:
          'We can keep maintaining it, or hand it over to the team you hire, with documentation.',
        alternativeApproach: 'Your team owns the roadmap day to day.',
      },
    ],
    updated: REVIEWED,
  },
  'no-code-wrappers': {
    slug: 'no-code-wrappers',
    title: 'Custom software or no-code tools?',
    shortTitle: 'Custom software vs no-code tools',
    metaDescription:
      'When no-code tools like Zapier, Make or Bubble are enough, and when a business is better served by custom software it owns.',
    subtitle:
      'No-code is often the right first step. Here is how to tell when you have outgrown it.',
    summary:
      'No-code tools are quick to set up and good for simple flows. Custom software fits when the work gets complex, the data is sensitive or the monthly tool bills keep growing.',
    inShort:
      'Start with no-code if it does the job; move to custom software when it starts breaking, costing too much or holding your data.',
    comparisonTarget: 'No-code tools (Zapier, Make, Bubble and similar)',
    questionHeading: 'When should I move from no-code tools to custom software?',
    answerFirst:
      'Stay on no-code tools while your flows are simple and the monthly cost is fair. Consider custom software when a workflow has many branches or exceptions, when failures go unnoticed, when you need your customer data in your own systems, or when per-task fees grow with every order. We are happy to tell you if a no-code tool is the better answer.',
    leadDefinition:
      'Custom software is built for one business, runs on accounts that business controls, and can be changed, tested and versioned like any other code.',
    keywords: [
      'custom software vs no-code',
      'outgrowing Zapier',
      'replace no-code automation',
      'workflow automation for small business',
    ],
    tableRows: [
      {
        dimension: 'Getting started',
        wtfearApproach: 'Takes longer to start, because it is built around your exact workflow.',
        alternativeApproach: 'Very quick to set up for common, simple flows.',
      },
      {
        dimension: 'Complex rules',
        wtfearApproach: 'Handles exceptions, approvals and edge cases in code that can be tested.',
        alternativeApproach: 'Gets hard to follow and fix as branches and exceptions pile up.',
      },
      {
        dimension: 'Your data',
        wtfearApproach: 'Stays in systems on your own accounts.',
        alternativeApproach: 'Passes through, and is often stored by, each tool in the chain.',
      },
      {
        dimension: 'When something fails',
        wtfearApproach: 'Built with logging and alerts, so failures are seen and retried.',
        alternativeApproach: 'Depends on each tool; some failures are easy to miss.',
      },
      {
        dimension: 'Running cost',
        wtfearApproach:
          'Hosting on your own accounts, plus support if you want it. The build is priced by scope.',
        alternativeApproach: 'A monthly fee per tool, often rising with the number of tasks.',
      },
    ],
    updated: REVIEWED,
  },
  'custom-ai-agents-vs-nocode-wrappers': {
    slug: 'custom-ai-agents-vs-nocode-wrappers',
    title: 'Custom AI agents or no-code agent builders?',
    shortTitle: 'Custom AI agents vs no-code builders',
    metaDescription:
      'When a no-code AI agent builder is enough and when a custom AI agent fits better: checks, human approval, testing and where your data goes.',
    subtitle:
      'How to choose when an AI assistant will talk to your customers or act in your tools.',
    summary:
      'Agent builders are good for trying an idea. A custom agent fits when it must follow your rules, hand hard cases to a person and be tested before every change.',
    inShort:
      'Try ideas in a builder; use a custom agent when mistakes cost money or customers, and a person must stay in control.',
    comparisonTarget: 'No-code AI agent builders',
    questionHeading: 'When should I build a custom AI agent instead of using a no-code builder?',
    answerFirst:
      'Use a no-code builder to test whether an AI assistant helps at all. Build a custom agent when it will take real actions, like refunds, bookings or updates to your records, when it must hand unclear cases to your staff, or when you need to test it before each change. A custom agent checks its answers against your own information and leaves the decisions that matter to people.',
    leadDefinition:
      'A custom AI agent is software that answers or acts inside your tools, with clear rules for what it may do on its own and when it must ask a person.',
    keywords: [
      'custom AI agent vs no-code',
      'AI agent with human approval',
      'AI chatbot for business',
      'build an AI agent',
    ],
    tableRows: [
      {
        dimension: 'Following your rules',
        wtfearApproach:
          'Its answers and actions are checked in code before anything is sent or changed.',
        alternativeApproach: 'Mostly guided by prompt instructions, which models can ignore.',
      },
      {
        dimension: 'Hard cases',
        wtfearApproach: 'Unclear or high-stakes requests go to a person to approve.',
        alternativeApproach: 'Depends on the builder; some always try to answer.',
      },
      {
        dimension: 'Testing changes',
        wtfearApproach:
          'A saved set of real examples is re-run before each change, so regressions show up early.',
        alternativeApproach: 'Usually tested by hand in the builder.',
      },
      {
        dimension: 'Seeing what happened',
        wtfearApproach: 'Each conversation and action is logged where you can review it.',
        alternativeApproach: 'Logs live in the vendor dashboard, in the detail it offers.',
      },
      {
        dimension: 'Choice of AI model',
        wtfearApproach: 'The model can be swapped as better or cheaper ones appear.',
        alternativeApproach: 'Limited to the models the builder supports.',
      },
    ],
    updated: REVIEWED,
  },
  'sovereign-voice-ai-vs-per-minute-apis': {
    slug: 'sovereign-voice-ai-vs-per-minute-apis',
    title: 'Your own voice AI or a per-minute voice platform?',
    shortTitle: 'Own voice AI vs per-minute platforms',
    metaDescription:
      'When a hosted per-minute voice AI platform is enough and when a voice agent on your own accounts fits better: call volume, data, control and cost.',
    subtitle: 'For businesses that want an AI to answer or make phone calls.',
    summary:
      'Hosted voice platforms are the fastest way to start. A voice agent on your own accounts fits when call volume is high, recordings must stay with you or you need it tied closely to your systems.',
    inShort:
      'Start on a hosted platform; consider your own setup when per-minute fees, data rules or integration needs outgrow it.',
    comparisonTarget: 'Hosted per-minute voice AI platforms',
    questionHeading:
      'When does running my own voice AI make more sense than a per-minute platform?',
    answerFirst:
      'A hosted per-minute platform is usually right while you are testing and call volume is low. Running a voice agent on your own accounts can make sense when per-minute fees add up, when call recordings and customer details must stay in your systems, or when the agent needs to work closely with your booking, billing or order tools. We compare both for your case on a call.',
    leadDefinition:
      'A self-hosted voice agent runs the call connection, speech recognition, the AI model and speech output on infrastructure the business controls.',
    keywords: [
      'voice AI agent for business',
      'self-hosted voice AI',
      'AI phone agent cost',
      'LiveKit voice agent',
    ],
    tableRows: [
      {
        dimension: 'Getting started',
        wtfearApproach: 'Takes longer, because the pieces are set up on your accounts.',
        alternativeApproach: 'Quick to try with ready-made voices and templates.',
      },
      {
        dimension: 'Recordings and customer data',
        wtfearApproach: 'Stay in storage on your own accounts.',
        alternativeApproach: 'Handled under the platform\u2019s own retention rules.',
      },
      {
        dimension: 'Working with your systems',
        wtfearApproach: 'Can call your booking, billing or order tools directly during the call.',
        alternativeApproach: 'Through the integrations and webhooks the platform offers.',
      },
      {
        dimension: 'Cost as calls grow',
        wtfearApproach:
          'Telephony and hosting on your accounts, plus the build, which is priced by scope.',
        alternativeApproach: 'A fee per minute that grows with every call.',
      },
      {
        dimension: 'Choice of voices and models',
        wtfearApproach: 'Speech and AI providers can be swapped one at a time.',
        alternativeApproach: 'Limited to what the platform bundles.',
      },
    ],
    updated: REVIEWED,
  },
};

export const COMPARISON_LIST: readonly ComparisonData[] = Object.values(COMPARISONS);

export const PLAYBOOKS: Record<string, PlaybookData> = {
  'governed-rag-evaluation-harness': {
    slug: 'governed-rag-evaluation-harness',
    title: 'Guide: reducing wrong answers in RAG with checks and test sets',
    shortTitle: 'Checking RAG answers before they ship',
    metaDescription:
      'A technical guide to catching unsupported AI answers: validate citations with Pydantic v2 and re-run a saved test set in CI before each release.',
    summary:
      'How to make an AI assistant cite its sources, refuse when it has no evidence, and catch regressions before release.',
    forWho: 'Developers and technical leads building an AI assistant on their own documents.',
    stack: ['Python 3.12', 'Pydantic v2', 'FastAPI', 'pytest', 'GitHub Actions'],
    questionHeading: 'How do you reduce unsupported answers in a RAG pipeline?',
    answerFirst:
      'No setup removes wrong answers completely, but you can catch many of them before users see them. Check every answer in code: it must cite passages that were actually retrieved, and it must meet a confidence and grounding threshold. Answers that fail go to a person. Then keep a saved set of real and tricky questions and re-run it in CI, so a change that makes answers worse is caught before release.',
    definitionLead:
      'A RAG evaluation harness is a saved set of test questions with expected behaviour, run automatically before each release to catch answers that are unsupported or wrong.',
    keywords: [
      'RAG evaluation',
      'Pydantic v2 validators',
      'reduce AI hallucinations',
      'RAG test set in CI',
    ],
    sections: [
      {
        heading: '1. Why RAG answers go wrong',
        content:
          'Language models write fluent text whether or not the retrieved passages support it. Without checks on what goes in and what comes out, a model can invent parameters, cite sources it never saw, or answer questions outside its scope.',
      },
      {
        heading: '2. Check citations with Pydantic v2',
        content:
          'Use a model validator on the response. If an answer is marked as resolved, it must cite at least one retrieved passage, and only passages that were retrieved. Otherwise the validator rejects it and the request goes to a person. The thresholds below are examples; tune them on your own data.',
        codeSnippet: `@model_validator(mode="after")
def verify_autonomous_citations(self) -> Self:
    if self.status == AgentStatus.RESOLVED_AUTONOMOUSLY:
        if not self.cited_chunk_ids:
            raise ValueError("RESOLVED_AUTONOMOUSLY requires at least 1 verified citation")
        # Example thresholds: tune them on your own evaluation set.
        if self.confidence_score < 0.82 or self.grounding_score < 0.78:
            raise ValueError("Confidence or grounding below minimum threshold")
    return self`,
      },
      {
        heading: '3. Re-run a saved test set before each release',
        content:
          'Manual spot checks miss regressions. Collect real past questions, tricky edge cases and prompt-injection attempts into a test set with the behaviour you expect. Run it in CI on every pull request and block the merge when citation checks or answer quality drop below the level you agreed.',
      },
    ],
    updated: REVIEWED,
  },
  'postgres-rls-pgvector-hybrid-search': {
    slug: 'postgres-rls-pgvector-hybrid-search',
    title: 'Guide: hybrid search in PostgreSQL with pgvector and RLS',
    shortTitle: 'Postgres hybrid search with RLS',
    metaDescription:
      'A technical guide to vector and keyword search in one PostgreSQL database, with Row-Level Security keeping each customer\u2019s data separate.',
    summary:
      'Keeping embeddings next to your business data, so search and access rules live in one place.',
    forWho: 'Developers building search or AI features into a multi-customer app.',
    stack: ['PostgreSQL 16', 'pgvector', 'HNSW', 'Full-text search', 'Row-Level Security'],
    questionHeading: 'Why keep vector search and Row-Level Security in one PostgreSQL database?',
    answerFirst:
      'Keeping embeddings in PostgreSQL next to your other tables means there is no second database to keep in sync, and the same Row-Level Security policies apply to vector search as to every other query. You combine an HNSW vector index with a full-text index and merge the two result lists in one query.',
    definitionLead:
      'Hybrid search in PostgreSQL combines pgvector similarity search with keyword search and merges the results, inside the same database and access rules as the rest of the app.',
    keywords: ['PostgreSQL RLS', 'pgvector HNSW', 'hybrid search PostgreSQL', 'multi-tenant RAG'],
    sections: [
      {
        heading: '1. Why one database helps',
        content:
          'A separate vector database adds a sync step, a second place for bugs and a second set of access rules to keep correct. With embeddings in PostgreSQL, Row-Level Security policies limit vector search to the current customer\u2019s rows in the same way as every other query.',
      },
      {
        heading: '2. Create the indexes',
        content:
          'Create an HNSW index for cosine distance searches and a GIN index on a stored tsvector column for keyword search. The index settings below are common starting values.',
        codeSnippet: `CREATE INDEX idx_knowledge_chunks_hnsw 
    ON knowledge_chunks USING hnsw (embedding vector_cosine_ops)
    WITH (m = 16, ef_construction = 64);

CREATE INDEX idx_knowledge_chunks_tsv 
    ON knowledge_chunks USING gin (search_tsv);`,
      },
      {
        heading: '3. Merge the two result lists',
        content:
          'Run the vector search and the keyword search as two CTEs and merge them with Reciprocal Rank Fusion (a constant of 60 is a common default). You get meaning-based and exact-word matches in one round trip to the database.',
      },
    ],
    updated: REVIEWED,
  },
  'hybrid-rag-pgvector-paradedb-bm25': {
    slug: 'hybrid-rag-pgvector-paradedb-bm25',
    title: 'Guide: hybrid RAG with pgvector and ParadeDB BM25',
    shortTitle: 'Hybrid RAG: pgvector and BM25',
    metaDescription:
      'A technical guide to combining pgvector similarity search with ParadeDB BM25 keyword ranking in one PostgreSQL query using Reciprocal Rank Fusion.',
    summary: 'Why AI search needs both meaning and exact words, and how to merge the two in SQL.',
    forWho: 'Developers whose AI search misses exact codes, names or numbers.',
    stack: ['PostgreSQL 16', 'pgvector', 'ParadeDB pg_search', 'Reciprocal Rank Fusion'],
    questionHeading: 'Why does hybrid RAG need both vector search and BM25?',
    answerFirst:
      'Vector search finds passages with a similar meaning but often misses exact identifiers like product codes, error numbers or clause references. Keyword search with BM25 finds those exact words but misses paraphrases. Running both and merging them with Reciprocal Rank Fusion gives you both kinds of match.',
    definitionLead:
      'Hybrid RAG runs vector similarity search and BM25 keyword search side by side and merges the ranked results before passing them to the AI model.',
    keywords: [
      'ParadeDB BM25',
      'pgvector hybrid search',
      'Reciprocal Rank Fusion SQL',
      'hybrid RAG',
    ],
    sections: [
      {
        heading: '1. Exact words and meaning',
        content:
          'Embeddings group text by meaning, which blurs exact tokens such as invoice numbers or error codes. BM25 keeps those exact matches. Using both keeps literal precision while still finding reworded questions.',
      },
      {
        heading: '2. Merge in one query',
        content:
          'Take the top results from each search and score them with Reciprocal Rank Fusion: 1 / (60 + rank) from each list, added together. The constant keeps either list from dominating.',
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
    AND tenant_id = current_setting('app.tenant_id')::uuid
  LIMIT 40
)
SELECT COALESCE(s.id, l.id) AS chunk_id,
       COALESCE(1.0 / (60 + s.r), 0.0) + COALESCE(1.0 / (60 + l.r), 0.0) AS rrf_score
FROM semantic s
FULL OUTER JOIN lexical l ON s.id = l.id
ORDER BY rrf_score DESC LIMIT 12;`,
      },
      {
        heading: '3. Send only strong passages',
        content:
          'Pass only the top merged passages to the model. If even the best matches are weak, have the assistant say it does not know or hand the question to a person, instead of padding the prompt with weak passages.',
      },
    ],
    updated: REVIEWED,
  },
  'multi-agent-confidence-gates-escalation': {
    slug: 'multi-agent-confidence-gates-escalation',
    title: 'Guide: confidence checks and human hand-off for AI agents',
    shortTitle: 'AI agent checks and human hand-off',
    metaDescription:
      'A technical guide to deciding what an AI agent may do on its own: confidence checks, citation checks and handing unclear cases to a person.',
    summary:
      'How to give an AI agent clear rules for when to act, when to ask a person and when to say it does not know.',
    forWho: 'Teams putting an AI agent in front of customers or inside business tools.',
    stack: ['Python 3.12', 'Pydantic v2', 'FastAPI', 'PostgreSQL', 'OpenTelemetry'],
    questionHeading: 'How do you stop an AI agent from acting when it should ask a person?',
    answerFirst:
      'Make every agent turn end in one of a few named outcomes, such as resolved, hand to a person or not enough information. Allow "resolved" only when checks in code pass: the answer cites real sources and meets your confidence threshold. Actions that move money or make exceptions always go to a person, however confident the model sounds.',
    definitionLead:
      'A confidence check is a rule in code that decides whether an AI agent may act on its own, based on evidence such as citations and scores rather than how sure the text sounds.',
    keywords: [
      'AI agent human in the loop',
      'AI agent escalation',
      'AI confidence threshold',
      'safe AI agents',
    ],
    sections: [
      {
        heading: '1. Confidence is not the same as fluency',
        content:
          'Models write confident text even when the evidence is missing. Tie permission to act to signals you can check: how many retrieved sources are cited, whether the output matches the schema and whether business rules pass.',
      },
      {
        heading: '2. Name every outcome',
        content:
          'Each turn ends in a named state. Payments, refunds and policy exceptions always need a person\u2019s approval. The thresholds below are examples to tune on your own data.',
        codeSnippet: `class EscalationPolicy(BaseModel):
    decision: Literal["RESOLVED_AUTONOMOUSLY", "ESCALATE_HUMAN", "ABSTAIN"]
    grounding_score: float = Field(ge=0.0, le=1.0)
    confidence_score: float = Field(ge=0.0, le=1.0)
    cited_chunk_ids: list[str]
    escalation_reason: str | None = None

    @model_validator(mode="after")
    def gate_execution(self) -> Self:
        # Example thresholds: tune them on your own evaluation set.
        if self.decision == "RESOLVED_AUTONOMOUSLY":
            if self.confidence_score < 0.85 or self.grounding_score < 0.80 or not self.cited_chunk_ids:
                raise ValueError("Autonomous execution rejected by confidence gate")
        return self`,
      },
      {
        heading: '3. Learn from every hand-off',
        content:
          'When a person resolves a handed-off case, save the question, the passages found and the right answer into your test set, so the next release is checked against it.',
      },
    ],
    updated: REVIEWED,
  },
  'replacing-legacy-erp-nextjs-postgres': {
    slug: 'replacing-legacy-erp-nextjs-postgres',
    title: 'Guide: replacing an old ERP one piece at a time',
    shortTitle: 'Replacing an old ERP step by step',
    metaDescription:
      'A technical guide to moving off an old ERP without stopping daily work: replace one area at a time, run both side by side and compare.',
    summary:
      'How to move billing, stock or orders off an old system gradually, checking the numbers match before each switch.',
    forWho: 'Businesses and technical leads stuck on an old ERP or a tangle of spreadsheets.',
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL 16', 'Drizzle ORM'],
    questionHeading: 'How do you replace an old ERP without stopping daily operations?',
    answerFirst:
      'Replace it one area at a time instead of all at once. Pick one workflow, such as invoices or purchase orders, put a clear interface around it, and run the new system next to the old one. Compare the results every day, and switch that area over only when they match. Then move to the next area.',
    definitionLead:
      'The strangler-fig approach replaces an old system gradually: new modules take over one area at a time while the old system keeps running until it is no longer needed.',
    keywords: [
      'replace legacy ERP',
      'ERP migration',
      'strangler fig pattern',
      'custom ERP Next.js PostgreSQL',
    ],
    sections: [
      {
        heading: '1. Why all-at-once replacements stall',
        content:
          'Old ERPs hide years of business rules in stored procedures, macros and habits nobody wrote down. Rewriting everything at once means finding all of them at once. Start with one bounded workflow and a clear contract around it.',
      },
      {
        heading: '2. Record money as entries, not balances',
        content:
          'Store each money movement as a debit or credit entry that is never edited, with an idempotency key so a retry cannot post twice. Balances are calculated from the entries.',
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
        heading: '3. Run both side by side before switching',
        content:
          'Send the same events to both systems for a while and compare totals and stock counts automatically each night. Switch an area over only after the two have matched for as long as you agreed.',
      },
    ],
    updated: REVIEWED,
  },
  'multi-tenant-b2b-saas-rls': {
    slug: 'multi-tenant-b2b-saas-rls',
    title: 'Guide: keeping customer data separate with PostgreSQL RLS',
    shortTitle: 'Multi-tenant SaaS with PostgreSQL RLS',
    metaDescription:
      'A technical guide to keeping each customer\u2019s data separate in a B2B SaaS app with PostgreSQL Row-Level Security and per-request settings.',
    summary:
      'Adding a database-level safety net so one customer\u2019s data does not show up for another.',
    forWho: 'Founders and developers building software that several businesses share.',
    stack: ['PostgreSQL 16 RLS', 'Next.js 15', 'Drizzle ORM', 'Role-based access'],
    questionHeading: 'How do you keep customers\u2019 data separate in a B2B SaaS app?',
    answerFirst:
      'Filter by customer in your code, and add Row-Level Security in PostgreSQL as a second layer. Each request sets the current customer with SET LOCAL inside its transaction, and the database policies only return that customer\u2019s rows, even if a query forgets its filter.',
    definitionLead:
      'PostgreSQL Row-Level Security applies a policy to every read and write on a table, so rows are limited to the current customer set for the transaction.',
    keywords: [
      'PostgreSQL Row-Level Security',
      'multi-tenant SaaS',
      'SET LOCAL tenant_id',
      'SaaS data isolation',
    ],
    sections: [
      {
        heading: '1. Why filters in code are not enough on their own',
        content:
          'A missing customer filter is an easy mistake in a new report, a background job or a quick fix. Row-Level Security adds a check in the database itself, so one missed filter is far less likely to expose another customer\u2019s data.',
      },
      {
        heading: '2. Policies and per-request settings',
        content:
          'Use an application role that is not a superuser, turn on FORCE ROW LEVEL SECURITY for customer tables, and set the customer with SET LOCAL inside each transaction so pooled connections do not carry it over to the next request.',
        codeSnippet: `ALTER TABLE tenant_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_records FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON tenant_records
  USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
  WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);`,
      },
      {
        heading: '3. Index for the customer column',
        content:
          'Start composite indexes with the customer column, for example (tenant_id, created_at DESC), so queries filtered by the policy stay fast as data grows.',
      },
    ],
    updated: REVIEWED,
  },
};

export const PLAYBOOKS_LIST: readonly PlaybookData[] = Object.values(PLAYBOOKS);

/** "22 December 2026" for an ISO date, the same format the service pages use. */
export function formatReviewedDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
