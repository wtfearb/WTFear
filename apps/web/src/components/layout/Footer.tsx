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

/** Organised footer (REQUIREMENTS section 7), in the pre-redesign site's dark style. Server component. */
export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <img
              src="/brand/wtfearb-wordmark-dark.svg"
              alt={BRAND_NAME}
              width={145}
              height={28}
              loading="lazy"
              style={{ height: 28, width: 'auto' }}
            />
            <p>
              <b style={{ color: 'var(--dark-fg)' }}>{BRAND_TAGLINE}</b> {HERO.agenda}
            </p>
            <p>Serves Hyderabad, India.</p>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {SERVICE_GROUPS.map((g) => (
                <li key={g.id}>
                  <Link href={`/services#${g.id}`}>{g.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </li>
              <li>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={X_URL} target="_blank" rel="noopener noreferrer">
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <p>
            &copy; {year} {BRAND_NAME}. [to confirm: registered company name]
          </p>
          <nav aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
