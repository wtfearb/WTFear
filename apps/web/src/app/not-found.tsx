import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { FinalCall } from '@/components/site/FinalCall';
import Link from '@/components/site/Link';
import type { Metadata } from 'next';
import type React from 'react';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound(): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="lv-in lv-lost">
          <p className="lv-label">Page not found</p>
          <p className="lv-404" aria-hidden="true">
            <span>4</span>
            <i />
            <span>4</span>
          </p>
          <h1 className="lv-md">
            What if this page <em>existed?</em>
          </h1>
          <p className="lv-lede">It doesn&rsquo;t, or its address has changed. Try one of these.</p>
          <ul className="lv-index">
            {(
              [
                ['Home', '/', 'Start from the beginning'],
                ['Solutions', '/services', 'What we build and look after'],
                ['Work', '/work', 'What we have made'],
                ['Contact', '/contact', 'Ask us directly'],
              ] as const
            ).map(([name, href, what]) => (
              <li key={href}>
                <Link href={href}>
                  <h2>{name}</h2>
                  <p>{what}</p>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <FinalCall source="not-found-final" />
      </main>
      <Footer />
    </>
  );
}
