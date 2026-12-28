'use client';

import { STUDIO_EMAIL, WHATSAPP_NUMBER_DISPLAY, WHATSAPP_URL } from '@/lib/site-config';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

const LOGO_BOX = '0 0 878 163';

const NAV_ITEMS: readonly { readonly label: string; readonly href: string }[] = [
  { label: 'Work', href: '/work' },
  { label: 'Solutions', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function Wordmark(): React.ReactElement {
  return (
    <svg className="wordmark" viewBox={LOGO_BOX} role="img" aria-label="WTFearB">
      <use href="#logo-all" />
    </svg>
  );
}

/** The time where we are, so a visitor knows whether we are awake. */
function Clock(): React.ReactElement {
  const [now, setNow] = useState('');
  useEffect(() => {
    const read = () =>
      setNow(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }).format(new Date())
      );
    read();
    const id = setInterval(read, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span className="nav-clock">{now ? `HYD ${now} IST` : '\u00a0'}</span>;
}

/**
 * The bar slides away on the way down and back on the way up. Its action goes to the closing
 * section (#start), which every page ends with. On phones the links open in a full-screen native
 * <dialog> that grows out of its button: it traps focus and closes on Escape.
 */
export function Header(): React.ReactElement {
  const pathname = usePathname() || '/';
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();

  return (
    <>
      {/* Next.js focuses the first element of a new page, so the link sits inside a box. */}
      <div className="skip-box">
        <a href="#main-content" className="visually-hidden skip">
          Skip to content
        </a>
      </div>
      <header className="nav-float">
        <div className="nav-pill">
          <Link href="/" aria-label="WTFearB home" className="nav-home">
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="nav-links">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-label={item.label}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="nav-end">
            <Clock />
            <a href="#start" className="lv-btn lv-btn-ink">
              Discuss your what if <span aria-hidden="true">↗</span>
            </a>
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Open the menu"
            aria-haspopup="dialog"
            onClick={() => drawer.current?.showModal()}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <dialog ref={drawer} className="drawer" aria-label="Menu">
        <div className="drawer-top">
          <Wordmark />
          <button type="button" className="nav-toggle" aria-label="Close the menu" onClick={close}>
            <i />
            <i />
          </button>
        </div>
        <nav aria-label="Menu" className="drawer-links">
          {[{ label: 'Home', href: '/' }, ...NAV_ITEMS, { label: 'Contact', href: '/contact' }].map(
            (item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                style={{ '--i': i } as React.CSSProperties}
                aria-current={
                  (item.href === '/' ? pathname === '/' : isActive(pathname, item.href))
                    ? 'page'
                    : undefined
                }
              >
                {item.label}
                <small aria-hidden="true">{`0${i + 1}`}</small>
              </Link>
            )
          )}
        </nav>
        <div className="drawer-foot">
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {WHATSAPP_NUMBER_DISPLAY}
          </a>
          <a href="#start" className="lv-btn lv-btn-hot" onClick={close}>
            Discuss your what if <span aria-hidden="true">↗</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
