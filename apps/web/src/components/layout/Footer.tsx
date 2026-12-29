import { Lines } from '@/components/live/Lines';
import { DiscussLink } from '@/components/site/DiscussLink';
import Link from '@/components/site/Link';
import { BRAND_FULL_NAME, BRAND_LOCATION, BRAND_NAME, BRAND_TAGLINE } from '@/lib/brand';
import { TRACKS } from '@/lib/content/home';
import {
  BOOKING_URL,
  LINKEDIN_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  WHATSAPP_URL,
  X_URL,
} from '@/lib/site-config';
import type React from 'react';
import { PhoneIcon, WhatsAppIcon } from '../icons/ContactIcons';
import { Wordmark } from './Header';
import { LOGO_BOX, LOGO_PARTS } from './Logo';

const PAGES: readonly (readonly [string, string])[] = [
  ['Home', '/'],
  ['Work', '/work'],
  ['Solutions', '/services'],
  ['Process', '/process'],
  ['Blueprints', '/blueprints'],
  ['Insights', '/insights'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

/** The last dark sheet: one big line, every link, and the name at full width. */
export function Footer(): React.ReactElement {
  return (
    <>
      <footer className="foot lv-dark">
        <div className="lv-in">
          <div className="lv-last">
            <div>
              <p className="lv-label">
                <i className="lv-live" /> Free 30-minute diagnosis
              </p>
              <Lines as="p" lines={['Make your', '*what if* happen']} />
            </div>
            <a className="lv-round" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">↗</span>
              Start a 30{'\u2011'}min chat
            </a>
          </div>
          <div className="foot-in">
            <div className="foot-brand">
              <Wordmark />
              <p>
                {BRAND_FULL_NAME}. {BRAND_TAGLINE} <span>{BRAND_LOCATION}</span>.
              </p>
            </div>
            <nav aria-label="Pages">
              <h2>Pages</h2>
              {PAGES.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Solutions">
              <h2>Solutions</h2>
              {TRACKS.map((t) => (
                <Link key={t.href} href={t.href}>
                  {t.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Social">
              <h2>Social</h2>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={X_URL} target="_blank" rel="noopener noreferrer">
                X
              </a>
              <a href="https://github.com/wtfearb" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </nav>
            <div className="foot-contact">
              <h2>Contact</h2>
              <a href={`mailto:${STUDIO_EMAIL}`}>
                <small>New projects</small>
                {STUDIO_EMAIL}
              </a>
              <a href={`mailto:${SUPPORT_EMAIL}`}>
                <small>Client support</small>
                {SUPPORT_EMAIL}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <small>WhatsApp</small>
                {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </div>
          </div>
          <div className="foot-base">
            <p>
              © {new Date().getFullYear()} {BRAND_NAME}
            </p>
            <nav aria-label="Legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/cookies">Cookies</Link>
              <a href="#main-content">Back to top ↑</a>
            </nav>
          </div>
        </div>
        <svg className="lv-name" viewBox={LOGO_BOX} aria-hidden="true" data-rise="">
          {LOGO_PARTS.map((href, i) => (
            <use key={href} href={href} style={{ '--i': i } as React.CSSProperties} />
          ))}
        </svg>
      </footer>
      <aside className="lv-dock" aria-label="Quick contact">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us">
          <WhatsAppIcon />
        </a>
        <a href={`tel:${WHATSAPP_NUMBER_E164}`} aria-label="Call us">
          <PhoneIcon />
        </a>
        <DiscussLink source="dock" />
      </aside>
    </>
  );
}
