'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuditModal } from '../modals/AuditModalProvider';
import { MobileNavDrawer } from './MobileNavDrawer';
import { trackClientEvent } from '../TelemetryTracker';

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Engineering Blueprints', href: '/blueprints' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Header(): React.ReactElement {
  const pathname = usePathname();
  const { openModal } = useAuditModal();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleAuditClick = (sourceLabel: string) => {
    trackClientEvent('cta_click', sourceLabel);
    openModal();
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E2E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left Brand Lockup - Prominent Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group py-1"
            aria-label="WTFearB Home"
          >
            <img
              src="/brand/wtfearb-wordmark-light.svg"
              alt="WTFearB"
              className="h-7 sm:h-8 w-auto block transition-opacity group-hover:opacity-90"
            />
          </Link>

          {/* Center Navigation with Active Orange Bottom Bar */}
          <nav className="hidden lg:block" aria-label="Primary navigation">
            <ul className="flex items-center gap-8 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`font-sans text-[13.5px] transition-colors relative py-1.5 inline-block ${
                        isActive
                          ? 'font-semibold text-[#0A0A0C]'
                          : 'font-medium text-[#4B4E59] hover:text-[#0A0A0C]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C83E1B]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Primary CTAs (Desktop + Mobile) & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop 1-click Demo CTA */}
            <button
              type="button"
              onClick={() => handleAuditClick('Header Desktop: Book a Demo')}
              className="hidden lg:inline-flex items-center gap-2 bg-[#0A0A0C] hover:bg-[#1E2028] text-white font-sans text-[13px] font-medium px-4 py-2 rounded-[2px] whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Book a Demo</span>
              <span className="text-[#C83E1B]" aria-hidden="true">
                &rarr;
              </span>
            </button>

            {/* Mobile 1-tap Compact Demo CTA right next to hamburger */}
            <button
              type="button"
              onClick={() => handleAuditClick('Header Mobile: Book a Demo')}
              className="inline-flex lg:hidden items-center bg-[#0A0A0C] hover:bg-[#1E2028] text-white text-[12px] font-medium px-2.5 sm:px-3 py-1.5 rounded-[2px] whitespace-nowrap transition-colors cursor-pointer"
            >
              Book a Demo
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="inline-flex lg:hidden w-8 h-8 items-center justify-center text-[#0A0A0C] border border-[#E2E2E8] hover:border-[#0A0A0C] hover:bg-[#F9F9FB] rounded-[2px] transition-colors cursor-pointer"
              aria-expanded={mobileNavOpen}
              aria-label="Open navigation menu"
              title="Menu"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onOpenAuditModal={openModal}
      />
    </>
  );
}
