import type { Metadata } from 'next';
import Link from '@/components/site/Link';
import { Suspense } from 'react';
import { AdminLoginForm } from './AdminLoginForm';

export const metadata: Metadata = {
  title: 'Engineering Command Center Login | WTFearB',
  description: 'Restricted access engineering console authentication.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AboutAdminLoginPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#E2E2E8] flex flex-col justify-center items-center px-4 py-10 selection:bg-[#C83E1B] selection:text-white">
      <div className="w-full max-w-md border border-[#272A34] border-t-2 border-t-[#C83E1B] bg-[#14161B] p-6 sm:p-8 shadow-2xl rounded-[2px]">
        <img
          src="/brand/wtfearb-wordmark-dark.svg"
          alt="WTFearB"
          className="h-7 w-auto mx-auto mb-5 block"
        />

        <div className="flex items-center justify-between pb-4 border-b border-[#272A34]">
          <span className="font-mono text-xs font-bold tracking-wider text-white uppercase">
            Command Center
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#272A34] bg-[#0C0D10] text-[#9B9EAD]">
            Restricted Access
          </span>
        </div>

        <div className="mt-6">
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">
            Authenticate Session
          </h1>
          <p className="mt-2 text-xs font-mono text-[#9B9EAD] leading-relaxed">
            Enter the studio master secret to access live visitor telemetry, audit leads CRM,
            project CMS, and calculator pricing controllers.
          </p>
        </div>

        <div className="mt-6">
          <Suspense
            fallback={
              <div className="font-mono text-xs text-[#717482]">Loading login portal...</div>
            }
          >
            <AdminLoginForm />
          </Suspense>
        </div>

        <div className="mt-8 pt-4 border-t border-[#272A34] flex items-center justify-between text-[11px] font-mono text-[#5A5D6A]">
          <span>HTTP-Only Signed Session</span>
          <Link href="/" className="hover:text-white transition-colors">
            &larr; Return to WTFearB
          </Link>
        </div>
      </div>
    </div>
  );
}
