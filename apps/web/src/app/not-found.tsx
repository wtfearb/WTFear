import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { DiscussButton } from '@/components/site/DiscussButton';
import type { Metadata } from 'next';
import Link from 'next/link';
import type React from 'react';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound(): React.ReactElement {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <Header />
      <main id="main-content" className="flex-1 pb-24 pt-16 md:pt-24">
        <div className="wrap">
          <p className="eyebrow m-0">Page not found</p>
          <h1 className="display-xl m-0 mt-4 max-w-[14ch]">
            This page turned into a what if<span className="q-mark">?</span>
          </h1>
          <p className="lede m-0 mt-6 max-w-[40ch]">
            The address may have changed. These will get you back on track.
          </p>
          <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 text-[1.125rem] font-semibold">
            <li>
              <Link href="/" className="link-underline ring-brand">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="link-underline ring-brand">
                Services
              </Link>
            </li>
            <li>
              <Link href="/work" className="link-underline ring-brand">
                Work
              </Link>
            </li>
          </ul>
          <div className="mt-10">
            <DiscussButton source="404" size="lg" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
