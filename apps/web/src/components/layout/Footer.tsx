'use client';

import React from 'react';
import Link from 'next/link';
import {
  LINKEDIN_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  X_URL,
} from '@/lib/site-config';
import { useAuditModal } from '../modals/AuditModalProvider';
import { trackClientEvent } from '../TelemetryTracker';
import {
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
  XIcon,
} from '../icons/ContactIcons';

const EXPLORE_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Engineering Blueprints', href: '/blueprints' },
  { label: 'Playbooks & Guides', href: '/playbooks' },
  { label: 'Projects & Case Studies', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Footer(): React.ReactElement {
  const { openModal } = useAuditModal();

  const handleScrollToTop = () => {
    if (typeof window !== 'undefined') {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleFooterAuditClick = () => {
    trackClientEvent('cta_click', 'Footer: Book a Demo');
    openModal();
  };

  return (
    <footer className="w-full bg-[#0C0D10] border-t-[1.5px] border-[#C83E1B] text-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* MAIN 3-COLUMN REGION */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-10 md:gap-0">
          {/* LEFT COLUMN — BRAND IDENTITY */}
          <div className="lg:col-span-5 md:pr-6 lg:pr-10">
            {/* Brand Lockup Row */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <img
                src="/brand/wtfearb-wordmark-dark.svg"
                alt="WTFearB"
                className="h-6 sm:h-7 w-auto block"
              />
              <span className="h-4 w-px bg-[#343740] mx-1" aria-hidden="true" />
              <span className="font-sans text-[14px] text-[#B7BBC4]">
                Make “What If” Work.
              </span>
            </div>

            {/* Company Description */}
            <p className="font-sans text-[14.5px] leading-[1.6] text-[#B7BBC4] max-w-md mb-7">
              Software development and practical AI automation for businesses with problems worth
              solving.
            </p>

            {/* Direct Enquiries Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#898E99]">
                DIRECT ENQUIRIES
              </span>
              <span className="h-3.5 w-px bg-[#343740]" aria-hidden="true" />
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="font-mono text-[13.5px] text-[#FFFFFF] hover:text-[#C83E1B] underline underline-offset-4 decoration-[#C83E1B] transition-colors focus-visible:outline-2 focus-visible:outline-[#C83E1B]"
              >
                {STUDIO_EMAIL}
              </a>
            </div>
          </div>

          {/* MIDDLE COLUMN — EXPLORE */}
          <div className="lg:col-span-3 md:px-6 lg:px-10 md:border-l md:border-[#343740] pt-8 md:pt-0 border-t border-[#343740] md:border-t-0">
            <div className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF] mb-5">
              EXPLORE
            </div>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 font-sans text-[14px] text-[#E2E4EC] hover:text-[#C83E1B] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span
                        className="text-[#C83E1B] transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* RIGHT COLUMN — CONNECT */}
          <div className="lg:col-span-4 md:pl-6 lg:pl-10 md:border-l md:border-[#343740] pt-8 md:pt-0 border-t border-[#343740] md:border-t-0 min-w-0">
            <div className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF] mb-5">
              CONNECT
            </div>

            <div className="space-y-3">
              {/* Row 1: Studio Email */}
              <div className="flex items-center gap-3 text-[13.5px] leading-snug min-w-0">
                <MailIcon className="w-4 h-4 shrink-0 text-[#C83E1B]" />
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="font-sans text-[#E2E4EC] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#343740] hover:decoration-[#C83E1B] transition-colors truncate"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>

              {/* Row 2: Support Email */}
              <div className="flex items-center gap-3 text-[13.5px] leading-snug min-w-0">
                <MailIcon className="w-4 h-4 shrink-0 text-[#C83E1B]" />
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-sans text-[#E2E4EC] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#343740] hover:decoration-[#C83E1B] transition-colors truncate"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>

              {/* Row 3: WhatsApp */}
              <div className="flex items-center gap-3 text-[13.5px] leading-snug min-w-0">
                <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#C83E1B]" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[#E2E4EC] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#343740] hover:decoration-[#C83E1B] transition-colors truncate"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </div>

              {/* Row 4: LinkedIn */}
              <div className="flex items-center gap-3 text-[13.5px] leading-snug min-w-0">
                <LinkedInIcon className="w-4 h-4 shrink-0 text-[#C83E1B]" />
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[#E2E4EC] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#343740] hover:decoration-[#C83E1B] transition-colors truncate"
                >
                  WTFearB on LinkedIn
                </a>
              </div>

              {/* Row 5: X */}
              <div className="flex items-center gap-3 text-[13.5px] leading-snug min-w-0">
                <XIcon className="w-4 h-4 shrink-0 text-[#C83E1B]" />
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[#E2E4EC] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#343740] hover:decoration-[#C83E1B] transition-colors truncate"
                >
                  @wtfearb on X
                </a>
              </div>
            </div>

            {/* Bottom 1-click Demo Modal Action */}
            <div className="mt-5 pt-3 border-t border-[#242731]">
              <button
                type="button"
                onClick={handleFooterAuditClick}
                className="group inline-flex items-center gap-2 font-sans text-[14.5px] font-semibold text-[#C83E1B] pb-1 border-b border-[#C83E1B] hover:text-[#E0532E] hover:border-[#E0532E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83E1B]"
              >
                <span>Book a Demo</span>
                <span
                  className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER BAR */}
        <div className="mt-12 pt-6 border-t border-[#343740] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-mono text-[12px] text-[#898E99]">
            &copy; {new Date().getFullYear()} WTFearB. Make “What If” Work.
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-[12px] text-[#B7BBC4]">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-[#C83E1B] transition-colors"
            >
              <span>LinkedIn</span>
              <span className="text-[#C83E1B]" aria-hidden="true">
                &#8599;
              </span>
            </a>

            <span className="h-3 w-px bg-[#343740]" aria-hidden="true" />

            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-[#C83E1B] transition-colors"
            >
              <span>X</span>
              <span className="text-[#C83E1B]" aria-hidden="true">
                &#8599;
              </span>
            </a>

            <span className="h-3 w-px bg-[#343740]" aria-hidden="true" />

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-[#C83E1B] transition-colors"
            >
              <span>WhatsApp</span>
              <span className="text-[#C83E1B]" aria-hidden="true">
                &#8599;
              </span>
            </a>

            <span className="h-3 w-px bg-[#343740]" aria-hidden="true" />

            <button
              type="button"
              onClick={handleScrollToTop}
              className="group inline-flex items-center gap-1 hover:text-[#C83E1B] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <span
                className="text-[#C83E1B] transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                &uarr;
              </span>
            </button>
          </div>
        </div>

        {/* Machine-Readable & Feeds (Hidden visually for humans, preserved in DOM for AI search crawlers) */}
        <div className="sr-only overflow-hidden w-px h-px" aria-hidden="false">
          <nav aria-label="Machine Feeds">
            <Link href="/llms.txt">/llms.txt (AI Crawler Context)</Link>
            <Link href="/llms-full.txt">/llms-full.txt (Technical Corpus)</Link>
            <Link href="/compare/traditional-dev-agencies">WTFearB vs Traditional Consultancies</Link>
            <Link href="/playbooks/governed-rag-evaluation-harness">
              Playbook: Eliminating Hallucinations in RAG
            </Link>
            <Link href="/sitemap.xml">/sitemap.xml</Link>
            <Link href="/robots.txt">/robots.txt</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
