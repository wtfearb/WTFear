'use client';

import { WhatsAppIcon } from '@/components/icons/ContactIcons';
import { DiscussButton } from '@/components/site/DiscussButton';
import { WHATSAPP_NUMBER_DISPLAY, WHATSAPP_URL } from '@/lib/site-config';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';

const NAV_ITEMS: readonly { readonly label: string; readonly href: string }[] = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'How we work', href: '/#how-we-work' },
  { label: 'About', href: '/about' },
];

function isActive(pathname: string, href: string): boolean {
  if (href.includes('#')) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header: logo, four links and the one primary action (REQUIREMENTS section 4).
 * On phones: logo, the primary action and a menu button here, plus a sticky
 * bottom bar with the primary action and WhatsApp one tap away.
 */
export function Header(): React.ReactElement {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close the menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // On phones the sticky bar steps aside while the page's hero (which has the same
  // buttons) is on screen, so it never covers the hero's own controls.
  const [heroInView, setHeroInView] = useState(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: look for a hero again on each page.
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero || typeof IntersectionObserver === 'undefined') {
      setHeroInView(false);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      rootMargin: '0px 0px -80px 0px',
    });
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="visually-hidden skip">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" aria-label="WTFearB home" className="brand">
            <img
              className="word"
              src="/brand/wtfearb-wordmark-light.svg"
              alt=""
              width={140}
              height={27}
              style={{ height: 27, width: 'auto' }}
            />
            <img
              className="mark"
              src="/brand/wtfearb-mark-light.svg"
              alt=""
              width={34}
              height={34}
            />
          </Link>

          <nav aria-label="Main" className="nav">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <DiscussButton source="header" className="btn-sm desk" />

          <div className="menu">
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
            {menuOpen ? (
              <nav id="site-menu" aria-label="Main" className="menu-panel">
                {[...NAV_ITEMS, { label: 'Contact', href: '/contact' }].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
                <p>
                  WhatsApp{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </p>
              </nav>
            ) : null}
          </div>
        </div>
      </header>

      {/* Sticky action bar on phones: the popup and WhatsApp, always one tap away. */}
      <div
        className="mobile-bar"
        data-hidden={heroInView ? '' : undefined}
        inert={heroInView || undefined}
      >
        <DiscussButton source="mobile-bar" />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with WTFearB on WhatsApp"
          className="btn wa"
        >
          <WhatsAppIcon />
        </a>
      </div>
    </>
  );
}
