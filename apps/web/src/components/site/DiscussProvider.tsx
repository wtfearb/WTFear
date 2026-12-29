'use client';

import { track } from '@vercel/analytics';
import type React from 'react';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DiscussForm } from './DiscussForm';

interface DiscussContextValue {
  readonly open: (options?: { domains?: readonly string[]; source?: string }) => void;
}

const DiscussContext = createContext<DiscussContextValue | null>(null);

export function useDiscuss(): DiscussContextValue {
  const ctx = useContext(DiscussContext);
  if (!ctx) throw new Error('useDiscuss must be used inside DiscussProvider');
  return ctx;
}

/**
 * Hosts the "Discuss your what if" popup for every page (REQUIREMENTS section 5).
 * Uses the native <dialog>: it traps focus, closes on Escape and returns focus
 * to the button that opened it.
 */
export function DiscussProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [session, setSession] = useState<{
    key: number;
    domains: readonly string[];
    source: string;
  } | null>(null);

  const open = useCallback((options?: { domains?: readonly string[]; source?: string }) => {
    const source = options?.source ?? 'unknown';
    track('discuss_open', { source });
    setSession((prev) => ({ key: (prev?.key ?? 0) + 1, domains: options?.domains ?? [], source }));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!session || !dialog || dialog.open) return;
    dialog.showModal();
    // Ready to type with a mouse and keyboard. On a phone the keyboard would hide the one-tap ways.
    if (matchMedia('(pointer: fine)').matches)
      dialog.querySelector<HTMLElement>('[data-first]')?.focus();
  }, [session]);

  function close(): void {
    dialogRef.current?.close();
  }

  return (
    <DiscussContext.Provider value={{ open }}>
      {children}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the backdrop click is a mouse extra; Escape closes the native dialog for keyboard users */}
      <dialog
        ref={dialogRef}
        className="discuss"
        aria-labelledby="discuss-title"
        onClose={() => setSession(null)}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
      >
        {session ? (
          <div className="discuss-inner">
            <button type="button" onClick={close} aria-label="Close" className="close">
              <span aria-hidden="true">&times;</span>
            </button>
            <DiscussForm
              key={session.key}
              titleId="discuss-title"
              initialDomains={session.domains}
              source={session.source}
            />
          </div>
        ) : null}
      </dialog>
    </DiscussContext.Provider>
  );
}
