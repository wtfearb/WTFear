'use client';

import { useEffect } from 'react';
import Link from '@/components/site/Link';

export default function AboutError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[WTFearB /about Boundary]', error.digest ?? 'untagged');
  }, [error]);

  return (
    <main className="min-h-[70vh] bg-[#F9F9FB] text-[#0A0A0C] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-2xl border border-[#D4D6DC] bg-[#FFFFFF] p-8 sm:p-10">
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E6EC] pb-4 mb-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C83E1B]">
            <span className="h-2 w-2 rounded-full bg-[#C83E1B]" aria-hidden="true" />
            <span>STUDIO MONOGRAPH // RECOVERY</span>
          </div>
          {error.digest && (
            <span className="font-mono text-[11px] text-[#52555E]">
              REF: {error.digest}
            </span>
          )}
        </div>

        <h1 className="font-sans font-extrabold text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#0A0A0C] mb-4">
          Studio monograph route interrupted.
        </h1>

        <p className="font-sans text-[15px] leading-[1.6] text-[#454850] mb-8">
          We could not complete rendering the studio overview at this moment. Retry
          loading the route or reach the engineering desk directly.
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
            href="/services"
            className="inline-flex items-center justify-center rounded-[2px] border border-[#0A0A0C] bg-[#0A0A0C] text-white font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 transition-colors hover:bg-[#1E2028]"
          >
            Explore Services
          </Link>
          <a
            href="mailto:hello@wtfearb.com?subject=WTFearB%20About%20Route%20Issue"
            className="inline-flex items-center justify-center rounded-[2px] border border-[#D4D6DC] bg-[#F9F9FB] text-[#0A0A0C] hover:border-[#0A0A0C] font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 transition-colors"
          >
            hello@wtfearb.com
          </a>
        </div>
      </div>
    </main>
  );
}
