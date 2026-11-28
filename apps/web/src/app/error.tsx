'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[WTFearB Runtime Boundary]', error.digest ?? 'untagged');
  }, [error]);

  return (
    <main className="min-h-[75vh] bg-[#F9F9FB] text-[#0A0A0C] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-2xl border border-[#D4D6DC] bg-[#FFFFFF] p-8 sm:p-10">
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E6EC] pb-4 mb-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C83E1B]">
            <span className="h-2 w-2 rounded-full bg-[#C83E1B]" aria-hidden="true" />
            <span>RUNTIME DIAGNOSTIC // RECOVERY</span>
          </div>
          {error.digest && (
            <span className="font-mono text-[11px] text-[#52555E]">
              REF: {error.digest}
            </span>
          )}
        </div>

        <h1 className="font-sans font-extrabold text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#0A0A0C] mb-4">
          An unexpected boundary interrupted rendering.
        </h1>

        <p className="font-sans text-[15px] leading-[1.6] text-[#454850] mb-8">
          The page encountered a transient execution fault. You can retry the route
          immediately or contact principal engineering directly if the issue persists.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-[2px] bg-[#C83E1B] hover:bg-[#B33516] text-white font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 transition-colors cursor-pointer"
          >
            Retry
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-[2px] border border-[#0A0A0C] bg-[#0A0A0C] text-white font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 transition-colors hover:bg-[#1E2028]"
          >
            Return Home
          </Link>
          <a
            href="mailto:hello@wtfearb.tech?subject=WTFearB%20Route%20Diagnostic"
            className="inline-flex items-center justify-center rounded-[2px] border border-[#D4D6DC] bg-[#F9F9FB] text-[#0A0A0C] hover:border-[#0A0A0C] font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 transition-colors"
          >
            hello@wtfearb.tech
          </a>
        </div>
      </div>
    </main>
  );
}
