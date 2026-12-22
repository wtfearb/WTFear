'use client';

import { WhatsAppIcon } from '@/components/icons/ContactIcons';
import { DiscussButton } from '@/components/site/DiscussButton';
import { WHATSAPP_URL } from '@/lib/site-config';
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
 * On phones: logo and a menu button here, plus a sticky bottom bar with the
 * primary action and WhatsApp one tap away.
 */
export function Header(): React.ReactElement {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-[var(--color-ink)] focus:px-4 focus:py-3 focus:text-[var(--color-paper)]"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-[var(--color-paper)]/95 backdrop-blur">
        <div className="wrap flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
          <Link
            href="/"
            aria-label="WTFearB home"
            className="ring-brand block shrink-0 py-2 leading-none"
          >
            <img
              src="/brand/wtfearb-wordmark-light.svg"
              alt="WTFearB"
              width={155}
              height={30}
              className="block h-[26px] w-auto md:h-[30px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="m-0 flex list-none items-center gap-8 p-0 text-[1rem] font-medium">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                    className={`ring-brand py-2 no-underline hover:underline hover:underline-offset-4 ${
                      isActive(pathname, item.href) ? 'underline underline-offset-4' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <DiscussButton source="header" variant="ink" className="hidden sm:inline-flex" />
            <button
              type="button"
              className="ring-brand inline-flex min-h-[44px] items-center px-3 text-[1rem] font-semibold lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="site-menu"
            aria-label="Main"
            className="border-t border-[var(--color-rule)] lg:hidden"
          >
            <ul className="wrap m-0 flex list-none flex-col p-0 py-2">
              {[...NAV_ITEMS, { label: 'Contact', href: '/contact' }].map((item) => (
                <li key={item.href} className="border-b border-[var(--color-rule)] last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                    className="ring-brand flex min-h-[52px] items-center text-[1.25rem] font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      {/* Sticky action bar on phones: the popup and WhatsApp, always one tap away. */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[var(--color-rule)] bg-[var(--color-paper)] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <DiscussButton source="mobile-bar" className="flex-1" />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with WTFearB on WhatsApp"
          className="btn btn-outline ring-brand w-12 shrink-0 px-0"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}
