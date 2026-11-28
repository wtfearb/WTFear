import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  getPricingConfigs,
  updatePricingConfig,
  getSiteSettings,
  updateSiteSettings,
} from '@/lib/db';
import type { PricingConfig } from '@/lib/db/schema';
import type { SiteSettings } from '@/lib/seed-data';
import { requireAdminAuth } from '@/lib/auth/admin-auth';
import { parseJsonBodyWithLimit } from '@/lib/security/rate-limit';

const ALLOWED_MODEL_SLUGS = new Set(['sprint', 'mvp', 'pod']);
const ALLOWED_PORTFOLIO_MODES = new Set([
  'showcase_10_projects',
  'coming_soon_empty_state',
]);

export async function GET(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const [pricing, settings] = await Promise.all([
      getPricingConfigs(false),
      getSiteSettings(),
    ]);
    return NextResponse.json(
      { pricing, settings },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: unknown) {
    console.error('[API /admin/pricing GET Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const parsedBody = await parseJsonBodyWithLimit(request, 64 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const { modelSlug, patch, settingsPatch } = parsedBody.data;

    let updatedSettings = null;
    if (settingsPatch && typeof settingsPatch === 'object' && !Array.isArray(settingsPatch)) {
      const rawSettings = settingsPatch as Record<string, unknown>;
      const sanitizedSettings: Partial<SiteSettings> = {};

      if (
        typeof rawSettings.portfolioDisplayMode === 'string' &&
        ALLOWED_PORTFOLIO_MODES.has(rawSettings.portfolioDisplayMode)
      ) {
        sanitizedSettings.portfolioDisplayMode =
          rawSettings.portfolioDisplayMode as SiteSettings['portfolioDisplayMode'];
      }
      if (typeof rawSettings.hideCommercialFigures === 'boolean') {
        sanitizedSettings.hideCommercialFigures = rawSettings.hideCommercialFigures;
      }

      if (Object.keys(sanitizedSettings).length > 0) {
        updatedSettings = await updateSiteSettings(sanitizedSettings);
      }
    }

    let updatedPricing = null;
    if (modelSlug && patch) {
      if (typeof modelSlug !== 'string' || !ALLOWED_MODEL_SLUGS.has(modelSlug)) {
        return NextResponse.json({ error: 'Invalid modelSlug' }, { status: 400 });
      }
      if (typeof patch !== 'object' || Array.isArray(patch)) {
        return NextResponse.json({ error: 'Invalid pricing patch' }, { status: 400 });
      }

      const raw = patch as Record<string, unknown>;
      const sanitizedPatch: Partial<PricingConfig> = {};

      if (typeof raw.title === 'string') {
        sanitizedPatch.title = raw.title.trim().slice(0, 255);
      }
      if (typeof raw.subtitle === 'string') {
        sanitizedPatch.subtitle = raw.subtitle.trim().slice(0, 1000);
      }
      if (typeof raw.baseMinUsd === 'number' && Number.isFinite(raw.baseMinUsd) && raw.baseMinUsd >= 0) {
        sanitizedPatch.baseMinUsd = Math.round(raw.baseMinUsd);
      }
      if (typeof raw.baseMaxUsd === 'number' && Number.isFinite(raw.baseMaxUsd) && raw.baseMaxUsd >= 0) {
        sanitizedPatch.baseMaxUsd = Math.round(raw.baseMaxUsd);
      }
      if (typeof raw.defaultDurationLabel === 'string') {
        sanitizedPatch.defaultDurationLabel = raw.defaultDurationLabel.trim().slice(0, 64);
      }
      if (typeof raw.teamAllocation === 'string') {
        sanitizedPatch.teamAllocation = raw.teamAllocation.trim().slice(0, 500);
      }
      if (Array.isArray(raw.deliverables)) {
        sanitizedPatch.deliverables = raw.deliverables
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.trim().slice(0, 300))
          .slice(0, 30);
      }
      if (typeof raw.isPublished === 'boolean') {
        sanitizedPatch.isPublished = raw.isPublished;
      }

      updatedPricing = await updatePricingConfig(modelSlug, sanitizedPatch);
    }

    return NextResponse.json({
      success: true,
      pricing: updatedPricing,
      settings: updatedSettings,
    });
  } catch (err: unknown) {
    console.error('[API /admin/pricing PATCH Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
