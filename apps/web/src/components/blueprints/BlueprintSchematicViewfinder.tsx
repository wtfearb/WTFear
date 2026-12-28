import type { BlueprintId } from '@/lib/state/blueprints-machine';
import type React from 'react';

interface BlueprintSchematicViewfinderProps {
  readonly id: BlueprintId;
}

export function BlueprintSchematicViewfinder({
  id,
}: BlueprintSchematicViewfinderProps): React.ReactElement {
  if (id === 'ai-triage') {
    return (
      <div className="relative p-5 sm:p-7 bg-[#F6F2EB] border border-[#E6E1DA] bg-[linear-gradient(to_right,#E6E1DA_1px,transparent_1px),linear-gradient(to_bottom,#E6E1DA_1px,transparent_1px)] bg-[size:20px_20px] rounded-[18px]">
        {/* Four Corner Viewfinder Brackets */}

        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171615] mb-5 flex items-center justify-between">
          <span>// TOPOLOGY: GOVERNED AI RETRIEVAL</span>
          <span className="text-[#BE2E18]">LATENCY: &lt; 370MS</span>
        </div>

        {/* 4 Connected Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-stretch">
          {/* Node 1 */}
          <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3 shadow-2xs flex flex-col justify-between">
            <span className="font-mono text-[9.5px] font-bold text-[#6E6963]">STEP 01</span>
            <div className="mt-2">
              <span className="font-mono text-[11px] font-bold text-[#171615] block leading-tight">
                INGRESS
              </span>
              <span className="font-sans text-[11px] text-[#6E6963] block mt-1 leading-snug">
                Pydantic Injection &amp; Signature Gate
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#6E6963] mt-2 block">&lt; 25ms</span>
          </div>

          {/* Node 2 */}
          <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3 shadow-2xs flex flex-col justify-between">
            <span className="font-mono text-[9.5px] font-bold text-[#6E6963]">STEP 02</span>
            <div className="mt-2">
              <span className="font-mono text-[11px] font-bold text-[#171615] block leading-tight">
                HYBRID RETRIEVAL
              </span>
              <span className="font-sans text-[11px] text-[#6E6963] block mt-1 leading-snug">
                pgvector HNSW + BM25 RRF
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#6E6963] mt-2 block">&lt; 50ms</span>
          </div>

          {/* Node 3 (Highlighted Gate) */}
          <div className="bg-[#FFFFFF] border-2 border-[#BE2E18] rounded-[18px] p-3 shadow-2xs flex flex-col justify-between relative">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-bold text-[#BE2E18]">
                STEP 03 // GATE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#BE2E18]" />
            </div>
            <div className="mt-2">
              <span className="font-mono text-[11px] font-bold text-[#BE2E18] block leading-tight">
                SCHEMA &amp; CITATION
              </span>
              <span className="font-sans text-[11px] text-[#4A4642] block mt-1 leading-snug font-medium">
                Grounding &ge; 0.82 + 100% Chunk Cites
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#BE2E18] font-bold mt-2 block">
              VALIDATE
            </span>
          </div>

          {/* Node 4 */}
          <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3 shadow-2xs flex flex-col justify-between">
            <span className="font-mono text-[9.5px] font-bold text-[#6E6963]">STEP 04</span>
            <div className="mt-2">
              <span className="font-mono text-[11px] font-bold text-[#171615] block leading-tight">
                AUTO / ROUTE
              </span>
              <span className="font-sans text-[11px] text-[#6E6963] block mt-1 leading-snug">
                Safe Resolve or Slack Escalation
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#6E6963] mt-2 block">&lt; 300ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'saas-portal') {
    return (
      <div className="relative p-5 sm:p-7 bg-[#171615] border border-[#3A3632] bg-[linear-gradient(to_right,#3A3632_1px,transparent_1px),linear-gradient(to_bottom,#3A3632_1px,transparent_1px)] bg-[size:20px_20px] rounded-[18px] text-white">
        {/* Four Corner Viewfinder Brackets */}

        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6E1DA] mb-5 flex items-center justify-between">
          <span>// TOPOLOGY: MULTI-TENANT ISOLATION</span>
          <span className="text-[#FF7A5C]">SECURITY: RLS ENFORCED</span>
        </div>

        {/* 3 Connected Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          {/* Node 1 */}
          <div className="bg-[#211F1D] border border-[#3A3632] rounded-[18px] p-4 flex flex-col justify-between">
            <span className="font-mono text-[9.5px] font-bold text-[#B9B2A8]">LAYER 01</span>
            <div className="mt-2">
              <span className="font-mono text-[11.5px] font-bold text-[#FFFFFF] block leading-tight">
                TENANT AUTH / SSO
              </span>
              <span className="font-sans text-[11px] text-[#B9B2A8] block mt-1.5 leading-snug">
                Edge Nonce &amp; Session Claims Verification
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#B9B2A8] mt-3 block">&lt; 15ms</span>
          </div>

          {/* Node 2 (Highlighted Gate) */}
          <div className="bg-[#211F1D] border-2 border-[#BE2E18] rounded-[18px] p-4 flex flex-col justify-between relative">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-bold text-[#FF7A5C]">
                LAYER 02 // POLICY
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#BE2E18]" />
            </div>
            <div className="mt-2">
              <span className="font-mono text-[11.5px] font-bold text-[#FF7A5C] block leading-tight">
                RBAC POLICY LAYER
              </span>
              <span className="font-sans text-[11px] text-[#E6E1DA] block mt-1.5 leading-snug font-medium">
                PostgreSQL 16 Row-Level Security
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#FF7A5C] font-bold mt-3 block">
              STRICT BOUNDARY
            </span>
          </div>

          {/* Node 3 */}
          <div className="bg-[#211F1D] border border-[#3A3632] rounded-[18px] p-4 flex flex-col justify-between">
            <span className="font-mono text-[9.5px] font-bold text-[#B9B2A8]">LAYER 03</span>
            <div className="mt-2">
              <span className="font-mono text-[11.5px] font-bold text-[#FFFFFF] block leading-tight">
                ISOLATED PARTITIONS
              </span>
              <span className="font-sans text-[11px] text-[#B9B2A8] block mt-1.5 leading-snug">
                Zero-Leakage SSR + React 19 RSC Stream
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#B9B2A8] mt-3 block">&lt; 200ms TTFB</span>
          </div>
        </div>
      </div>
    );
  }

  // event-spine
  return (
    <div className="relative p-5 sm:p-7 bg-[#F6F2EB] border border-[#E6E1DA] bg-[linear-gradient(to_right,#E6E1DA_1px,transparent_1px),linear-gradient(to_bottom,#E6E1DA_1px,transparent_1px)] bg-[size:20px_20px] rounded-[18px]">
      {/* Four Corner Viewfinder Brackets */}

      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171615] mb-5 flex items-center justify-between">
        <span>// TOPOLOGY: RESILIENT EVENT SPINE</span>
        <span className="text-[#FF7A5C]">TARGET: 5,000 REQ/S</span>
      </div>

      {/* 4 Connected Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-stretch">
        {/* Node 1 */}
        <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3.5 sm:p-4 flex flex-col justify-between">
          <span className="font-mono text-[9.5px] font-bold text-[#6E6963] leading-normal">
            STAGE 01
          </span>
          <div className="mt-2.5 pt-0.5">
            <span className="font-mono text-[11px] font-bold text-[#171615] block leading-snug">
              PRODUCERS
            </span>
            <span className="font-sans text-[11px] text-[#6E6963] block mt-1.5 leading-snug">
              Signed Webhooks &amp; Edge Ingestion
            </span>
          </div>
          <span className="font-mono text-[9px] text-[#6E6963] mt-3 block">&lt; 12ms</span>
        </div>

        {/* Node 2 (Highlighted Gate) */}
        <div className="bg-[#FFFFFF] border-2 border-[#BE2E18] rounded-[18px] p-3.5 sm:p-4 flex flex-col justify-between relative">
          <div className="flex items-start justify-between gap-2 pt-0.5">
            <span className="font-mono text-[9.5px] font-bold text-[#BE2E18] leading-normal">
              STAGE 02 // QUEUE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#BE2E18] mt-1 shrink-0" />
          </div>
          <div className="mt-2.5 pt-0.5">
            <span className="font-mono text-[11px] font-bold text-[#BE2E18] block leading-normal">
              IDEMPOTENT QUEUE
            </span>
            <span className="font-sans text-[11px] text-[#4A4642] block mt-1.5 leading-snug font-medium">
              Redis Streams + 24h Lock Key
            </span>
          </div>
          <span className="font-mono text-[9px] text-[#BE2E18] font-bold mt-3 block">
            DEDUPLICATE
          </span>
        </div>

        {/* Node 3 */}
        <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3.5 sm:p-4 flex flex-col justify-between">
          <span className="font-mono text-[9.5px] font-bold text-[#6E6963] leading-normal">
            STAGE 03
          </span>
          <div className="mt-2.5 pt-0.5">
            <span className="font-mono text-[11px] font-bold text-[#171615] block leading-snug">
              WORKERS &amp; DLQ
            </span>
            <span className="font-sans text-[11px] text-[#6E6963] block mt-1.5 leading-snug">
              Atomic Outbox &amp; Jittered Retry
            </span>
          </div>
          <span className="font-mono text-[9px] text-[#6E6963] mt-3 block">&lt; 35ms</span>
        </div>

        {/* Node 4 */}
        <div className="bg-[#FFFFFF] border border-[#E6E1DA] rounded-[18px] p-3.5 sm:p-4 flex flex-col justify-between">
          <span className="font-mono text-[9.5px] font-bold text-[#6E6963] leading-normal">
            STAGE 04
          </span>
          <div className="mt-2.5 pt-0.5">
            <span className="font-mono text-[11px] font-bold text-[#171615] block leading-snug">
              OTEL TRACES
            </span>
            <span className="font-sans text-[11px] text-[#6E6963] block mt-1.5 leading-snug">
              Distributed Context &amp; P1 Alerts
            </span>
          </div>
          <span className="font-mono text-[9px] text-[#6E6963] mt-3 block">&lt; 200ms</span>
        </div>
      </div>
    </div>
  );
}
