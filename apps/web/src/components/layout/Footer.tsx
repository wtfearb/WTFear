import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/brand';
import { HERO } from '@/lib/content/home';
import { SERVICE_GROUPS } from '@/lib/content/services-catalog';
import {
  LINKEDIN_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  X_URL,
} from '@/lib/site-config';
import Link from 'next/link';
import type React from 'react';

const COMPANY_LINKS: readonly { readonly label: string; readonly href: string }[] = [
  { label: 'Work', href: '/work' },
  { label: 'How we work', href: '/#how-we-work' },
  { label: 'Engineering Blueprints', href: '/blueprints' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

const LEGAL_LINKS: readonly { readonly label: string; readonly href: string }[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Sitemap', href: '/sitemap.xml' },
];

function ColumnHeading({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <h2 className="mb-4 text-[0.875rem] font-bold uppercase tracking-[0.08em] text-[#A1A1AA]">
      {children}
    </h2>
  );
}

const linkClass =
  'ring-brand text-[#E4E4E7] no-underline hover:text-white hover:underline hover:underline-offset-4';

/** Organised footer (REQUIREMENTS section 7). Server component: no script. */
export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();
  return (
    <footer className="on-night border-t border-[#3F3F46] pb-24 pt-16 sm:pb-10">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <img
              src="/brand/wtfearb-wordmark-dark.svg"
              alt={BRAND_NAME}
              width={145}
              height={28}
              loading="lazy"
              className="h-[28px] w-auto self-start"
            />
            <p className="m-0 text-[1.25rem] font-bold">{BRAND_TAGLINE}</p>
            <p className="m-0 max-w-[34ch] text-[1rem] text-[var(--color-night-body)]">
              {HERO.agenda}
            </p>
            <p className="m-0 text-[1rem] text-[var(--color-night-body)]">Hyderabad, India</p>
          </div>

          <nav aria-label="Services">
            <ColumnHeading>Services</ColumnHeading>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {SERVICE_GROUPS.map((g) => (
                <li key={g.id}>
                  <Link href={`/services#${g.id}`} className={linkClass}>
                    {g.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <ColumnHeading>Company</ColumnHeading>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <ColumnHeading>Connect</ColumnHeading>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <a href={`mailto:${STUDIO_EMAIL}`} className={linkClass}>
                  {STUDIO_EMAIL}
                </a>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={X_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#3F3F46] pt-6 text-[0.9375rem] text-[#A1A1AA] md:flex-row md:items-center md:justify-between">
          <p className="m-0">
            &copy; {year} {BRAND_NAME}. [to confirm: registered company name]
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="ring-brand text-[#D4D4D8] hover:text-white hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
