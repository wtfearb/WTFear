'use client';

import { redactHref } from '@/lib/telemetry/redact-href';
import type { ActivityEventType } from '@/lib/telemetry/ua-parser';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CONSENT_EVENT, readConsent } from './site/ConsentBanner';

export type { ActivityEventType };

const SESSION_STORAGE_KEY = 'wtfearb_sid';
const LEGACY_SESSION_KEY = 'wtfear_session_token';
const ENTRY_PATH_KEY = 'wtfearb_entry_path';
const ATTRIBUTION_STORAGE_KEY = 'wtfearb_attribution';

interface VisitorAttribution {
  lead?: string;
  ref?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

function syncAttributionFromUrl(): VisitorAttribution {
  if (typeof window === 'undefined') return {};
  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const stored: VisitorAttribution = existingRaw
      ? (JSON.parse(existingRaw) as VisitorAttribution)
      : {};
    const urlParams = new URLSearchParams(window.location.search);

    const next: VisitorAttribution = {
      lead: urlParams.get('lead')?.trim().slice(0, 56) || stored.lead,
      ref: urlParams.get('ref')?.trim().slice(0, 64) || stored.ref,
      utmSource: urlParams.get('utm_source')?.trim().slice(0, 64) || stored.utmSource,
      utmMedium: urlParams.get('utm_medium')?.trim().slice(0, 64) || stored.utmMedium,
      utmCampaign: urlParams.get('utm_campaign')?.trim().slice(0, 64) || stored.utmCampaign,
    };

    const cleaned: VisitorAttribution = {};
    if (next.lead) cleaned.lead = next.lead;
    if (next.ref) cleaned.ref = next.ref;
    if (next.utmSource) cleaned.utmSource = next.utmSource;
    if (next.utmMedium) cleaned.utmMedium = next.utmMedium;
    if (next.utmCampaign) cleaned.utmCampaign = next.utmCampaign;

    if (Object.keys(cleaned).length > 0) {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
  } catch {
    return {};
  }
}

let lastManualClickEventAt = 0;

export function getVisitorSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let token = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!token) {
      const legacy = window.sessionStorage.getItem(LEGACY_SESSION_KEY);
      token = legacy || `sid_${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`;
      window.localStorage.setItem(SESSION_STORAGE_KEY, token);
    }
    return token;
  } catch {
    return `sid_${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`;
  }
}

export const getClientSessionToken = getVisitorSessionId;

export function getClientEntryPath(): string {
  if (typeof window === 'undefined') return '/';
  try {
    let entry = window.sessionStorage.getItem(ENTRY_PATH_KEY);
    if (!entry) {
      entry = window.location.pathname;
      window.sessionStorage.setItem(ENTRY_PATH_KEY, entry);
    }
    return entry;
  } catch {
    return window.location.pathname || '/';
  }
}

function detectDeviceType(): string {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function isAdminRoutePath(p: string): boolean {
  return p.startsWith('/about/admin') || p.startsWith('/admin');
}

function dispatchTelemetryPayload(
  path: string,
  eventType: ActivityEventType,
  targetLabel?: string,
  payload?: Record<string, unknown>,
  useBeacon = false
): void {
  if (typeof window === 'undefined') return;
  if (isAdminRoutePath(path) || isAdminRoutePath(window.location.pathname)) {
    return;
  }
  // The site's own visitor tracker runs only after "Allow analytics" (ConsentBanner).
  if (readConsent() !== 'all') return;

  try {
    const sessionToken = getVisitorSessionId();
    const entryPath = getClientEntryPath();
    const referrer = document.referrer || undefined;
    // Re-read stored consent: the cached state can outlive a cleared choice.
    if (readConsent() !== 'all') return;
    const attribution = syncAttributionFromUrl();
    const utmSource =
      (attribution.lead ? `lead:${attribution.lead}` : attribution.utmSource) ||
      (attribution.ref ? `ref:${attribution.ref}` : undefined);

    const mergedPayload =
      Object.keys(attribution).length > 0 ? { ...(payload || {}), attribution } : payload;

    const body = {
      sessionId: sessionToken,
      sessionToken,
      entryPath,
      currentPath: path,
      referrer,
      utmSource: utmSource?.slice(0, 64),
      attribution,
      deviceType: detectDeviceType(),
      event: {
        eventType,
        targetLabel,
        payloadJson: mergedPayload,
      },
    };

    const jsonStr = JSON.stringify(body);

    if (useBeacon && typeof navigator !== 'undefined' && 'sendBeacon' in navigator) {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      navigator.sendBeacon('/api/telemetry', blob);
      return;
    }

    if (
      typeof navigator !== 'undefined' &&
      'sendBeacon' in navigator &&
      eventType !== 'page_view'
    ) {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const sent = navigator.sendBeacon('/api/telemetry', blob);
      if (sent) return;
    }

    void fetch('/api/telemetry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: jsonStr,
      keepalive: true,
    });
  } catch (err) {
    console.debug('[Telemetry] Event recording dropped:', err);
  }
}

/**
 * Global client-side interaction dispatcher.
 * Safely dispatches telemetry in background without blocking UI or throwing.
 */
export async function trackClientEvent(
  eventType: ActivityEventType,
  targetLabel?: string,
  payload?: Record<string, unknown>,
  options?: { internalAuto?: boolean }
): Promise<void> {
  if (typeof window === 'undefined') return;
  const currentPath = window.location.pathname;
  if (isAdminRoutePath(currentPath)) return;

  if (
    !options?.internalAuto &&
    eventType !== 'page_view' &&
    eventType !== 'scroll_depth' &&
    eventType !== 'page_exit'
  ) {
    lastManualClickEventAt = Date.now();
  }

  dispatchTelemetryPayload(currentPath, eventType, targetLabel, payload, false);
}

function classifyClickEvent(el: HTMLElement, label: string, href: string): ActivityEventType {
  const lowerLabel = label.toLowerCase();
  const tagName = el.tagName.toLowerCase();

  if (
    el.getAttribute('aria-label')?.toLowerCase().includes('copy') ||
    lowerLabel === 'copy' ||
    lowerLabel === 'copied'
  ) {
    return 'email_copy';
  }
  if (lowerLabel.includes('discuss your what if') || el.dataset.track === 'audit-modal') {
    return 'modal_open';
  }
  if (href.startsWith('/work/') || href.startsWith('/projects/')) {
    return 'project_click';
  }
  if (href.startsWith('/blueprints/')) {
    return 'blueprint_inspect';
  }
  if (el.closest('header, nav, footer') && tagName === 'a') {
    return 'nav_click';
  }
  if (
    (tagName === 'button' && (el as HTMLButtonElement).type === 'submit') ||
    el.dataset.track === 'cta' ||
    lowerLabel.includes('conversation') ||
    lowerLabel.includes('discuss') ||
    lowerLabel.includes('inspect') ||
    lowerLabel.includes('transmit')
  ) {
    return 'cta_click';
  }
  return 'element_click';
}

export function TelemetryTracker(): null {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);
  const [allowed, setAllowed] = useState(false);

  // Nothing is stored or sent until the visitor chooses "Allow analytics".
  useEffect(() => {
    setAllowed(readConsent() === 'all');
    const onConsent = (e: Event) => setAllowed((e as CustomEvent<string>).detail === 'all');
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  // 1. Page views, Scroll depth milestones, and Time-on-Page (page_exit)
  useEffect(() => {
    if (!allowed || !pathname || isAdminRoutePath(pathname)) return;

    const currentRoute = pathname;
    const pageStartMs = Date.now();
    const milestonesHit = new Set<number>();
    let maxScrollPct = 0;
    let exitSent = false;

    const attribution = syncAttributionFromUrl();
    const utmSource = attribution.utmSource;
    const utmMedium = attribution.utmMedium;
    const utmCampaign = attribution.utmCampaign;

    // Slight defer lets Next.js update document.title on client transitions
    const viewTimer = window.setTimeout(() => {
      if (lastTrackedPath.current === currentRoute) return;
      lastTrackedPath.current = currentRoute;

      dispatchTelemetryPayload(
        currentRoute,
        'page_view',
        document.title || `Route: ${currentRoute}`,
        {
          path: currentRoute,
          title: document.title,
          referrer: document.referrer || undefined,
          screenResolution: `${window.screen.width}x${window.screen.height}`,
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          utmSource,
          utmMedium,
          utmCampaign,
          lead: attribution.lead,
          ref: attribution.ref,
        }
      );
    }, 50);

    let scrollRafPending = false;
    const handleScroll = () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        scrollRafPending = false;
        const docHeight = Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight
        );
        const winHeight = window.innerHeight;
        const scrollable = Math.max(docHeight - winHeight, 1);
        const pct =
          docHeight <= winHeight + 20
            ? 100
            : Math.min(100, Math.round((window.scrollY / scrollable) * 100));

        if (pct > maxScrollPct) {
          maxScrollPct = pct;
        }

        const thresholds = [25, 50, 75, 100];
        for (const m of thresholds) {
          if (pct >= m && !milestonesHit.has(m)) {
            milestonesHit.add(m);
            dispatchTelemetryPayload(
              currentRoute,
              'scroll_depth',
              `Scroll ${m}%`,
              {
                path: currentRoute,
                milestone: m,
                maxScrollPct: pct,
              },
              true
            );
          }
        }
      });
    };

    const flushExit = () => {
      if (exitSent) return;
      exitSent = true;
      const durationMs = Math.max(0, Date.now() - pageStartMs);
      dispatchTelemetryPayload(
        currentRoute,
        'page_exit',
        `Exit (${Math.round(durationMs / 1000)}s, ${maxScrollPct}% scroll)`,
        {
          path: currentRoute,
          durationMs,
          maxScrollPct,
        },
        true
      );
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushExit();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flushExit);

    return () => {
      window.clearTimeout(viewTimer);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', flushExit);
      if (lastTrackedPath.current === currentRoute && !exitSent) {
        flushExit();
      }
    };
  }, [pathname, allowed]);

  // 2. Global Click Delegation across <a>, <button>, and [data-track]
  useEffect(() => {
    if (!allowed || !pathname || isAdminRoutePath(pathname)) return;

    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const actionable = target.closest('a, button, [data-track]') as HTMLElement | null;
      if (!actionable) return;
      if (isAdminRoutePath(window.location.pathname)) return;

      const href = actionable.getAttribute('href') || '';
      const tagName = actionable.tagName.toLowerCase();
      const rawText = (
        actionable.getAttribute('data-track-label') ||
        actionable.getAttribute('aria-label') ||
        actionable.textContent ||
        tagName
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);

      const clickTimestamp = Date.now();
      const currentPath = window.location.pathname;
      const eventType = classifyClickEvent(actionable, rawText, href);

      // Brief defer lets explicit React onClick trackClientEvent fire first if instrumented
      window.setTimeout(() => {
        if (
          lastManualClickEventAt >= clickTimestamp - 20 &&
          lastManualClickEventAt <= clickTimestamp + 50
        ) {
          return;
        }
        dispatchTelemetryPayload(
          currentPath,
          eventType,
          rawText,
          {
            path: currentPath,
            label: rawText,
            href: href ? redactHref(href) : undefined,
            tagName,
          },
          true
        );
      }, 30);
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [pathname, allowed]);

  return null;
}
