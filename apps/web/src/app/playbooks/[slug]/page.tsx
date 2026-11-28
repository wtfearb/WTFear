import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL } from '@/lib/site-config';
import { PLAYBOOKS } from '@/lib/content/aeo-catalog';
import { generateTechArticleJsonLd } from '@/lib/schema/json-ld';

export function generateStaticParams(): { slug: string }[] {
  return Object.keys(PLAYBOOKS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const playbook = PLAYBOOKS[slug];
  if (!playbook) return {};

  const ogImageUrl = `${SITE_URL}/api/og?slug=${encodeURIComponent(slug)}`;

  return {
    title: playbook.shortTitle,
    description: playbook.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/playbooks/${slug}`,
    },
    openGraph: {
      title: playbook.shortTitle,
      description: playbook.metaDescription,
      url: `${SITE_URL}/playbooks/${slug}`,
      siteName: 'WTFearB',
      type: 'article',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: playbook.shortTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: playbook.shortTitle,
      description: playbook.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function PlaybookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const playbook = PLAYBOOKS[slug];

  if (!playbook) {
    notFound();
  }

  const jsonLd = generateTechArticleJsonLd({
    headline: playbook.title,
    description: playbook.definitionLead,
    path: `/playbooks/${slug}`,
    keywords: playbook.keywords,
  });

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-1 py-12 md:py-20">
        <div className="mx-auto max-w-[var(--max-w-editorial)] px-4 sm:px-6 lg:px-8">
          <nav
            className="mb-6 font-mono text-xs text-[var(--color-ink-muted)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[var(--color-ink-primary)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/playbooks" className="hover:text-[var(--color-ink-primary)]">
              Playbooks
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-ink-primary)] font-bold">
              {playbook.slug}
            </span>
          </nav>

          <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent-signal)] font-bold mb-2">
            ENGINEERING PLAYBOOK // {playbook.targetLatency}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink-primary)] max-w-4xl">
            {playbook.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--color-ink-secondary)] max-w-3xl leading-relaxed">
            {playbook.summary}
          </p>

          {/* Answer-First AEO Direct Brief */}
          <section className="mt-10 max-w-4xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0A0A0C]">
              {playbook.questionHeading}
            </h2>
            <p className="mt-3 border-l-2 border-[#C83E1B] bg-[#FFFFFF] px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#1A1C22]">
              {playbook.answerFirst}
            </p>
          </section>

          <div className="mt-10 space-y-10 max-w-4xl">
            {playbook.sections.map((sec, idx) => (
              <section
                key={idx}
                className="border border-[var(--color-border-hairline)] bg-[var(--color-surface-elevated)] p-6 sm:p-8 space-y-4"
              >
                <h2 className="text-xl font-bold text-[var(--color-ink-primary)]">
                  {sec.heading}
                </h2>
                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  {sec.content}
                </p>
                {sec.codeSnippet && (
                  <pre className="p-4 bg-[var(--color-terminal-bg)] text-[var(--color-terminal-fg)] font-mono text-xs overflow-x-auto border border-[var(--color-terminal-border)]">
                    <code>{sec.codeSnippet}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 p-8 border-2 border-[var(--color-ink-primary)] bg-[var(--color-surface-elevated)] flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl">
            <div>
              <h3 className="text-xl font-bold text-[var(--color-ink-primary)]">
                Need to implement this architecture in your codebase?
              </h3>
              <p className="font-mono text-xs text-[var(--color-ink-muted)] mt-1">
                We ship this exact system in a deterministic 2-week rapid engineering sprint.
              </p>
            </div>
            <Link
              href="/contact?intent=audit"
              className="inline-flex items-center justify-center bg-[var(--color-accent-signal)] text-white px-6 py-3 font-mono text-xs font-semibold hover:bg-[var(--color-accent-signal-hover)] transition-colors"
            >
              CALCULATE SPRINT SCOPE &rarr;
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
