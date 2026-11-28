'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackClientEvent } from '../TelemetryTracker';
import { STUDIO_EMAIL } from '@/lib/site-config';
import { CloseIcon } from '../icons/ContactIcons';

interface MobileNavDrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onOpenAuditModal: () => void;
}

export function MobileNavDrawer({
  isOpen,
  onClose,
  onOpenAuditModal,
}: MobileNavDrawerProps): React.ReactElement | null {
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      closeBtnRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };

      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        triggerRef.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs lg:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className="w-4/5 max-w-sm h-full bg-[var(--color-surface-pure)] border-l border-[var(--color-border-hairline)] p-6 flex flex-col justify-between shadow-2xl"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-4">
            <Link href="/" onClick={onClose} className="flex items-center">
              <img
                src="/brand/wtfearb-wordmark-light.svg"
                alt="WTFearB"
                className="h-6 w-auto block"
              />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              title="Close"
              className="w-8 h-8 border border-[#E2E2E8] hover:border-[#0A0A0C] hover:bg-[#F9F9FB] rounded-[2px] flex items-center justify-center text-[#3F414A] hover:text-[#0A0A0C] transition-colors cursor-pointer shrink-0"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col space-y-3 font-sans text-sm font-medium list-none m-0 p-0">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Services' },
                { href: '/blueprints', label: 'Engineering Blueprints' },
                { href: '/playbooks', label: 'Playbooks & Guides' },
                { href: '/projects', label: 'Projects' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block py-1.5 text-[#3F414A] hover:text-[#C83E1B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--color-border-hairline)] space-y-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              trackClientEvent('cta_click', 'Mobile Nav: Book a Demo');
              onOpenAuditModal();
            }}
            className="w-full bg-[#0A0A0C] hover:bg-[#1E2028] text-white rounded-[2px] font-sans text-[13px] font-semibold py-2.5 px-4 transition-colors cursor-pointer"
          >
            Book a Demo &rarr;
          </button>
          <div className="text-center font-mono text-xs text-[var(--color-ink-muted)]">
            <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-[#0A0A0C] transition-colors">
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
