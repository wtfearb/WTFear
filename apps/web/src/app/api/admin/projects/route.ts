import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  getPortfolioProjects,
  upsertPortfolioProject,
  deletePortfolioProject,
  getSiteSettings,
  updateSiteSettings,
} from '@/lib/db';
import type { NewPortfolioProject } from '@/lib/db/schema';
import type { SiteSettings } from '@/lib/seed-data';
import { requireAdminAuth } from '@/lib/auth/admin-auth';
import { parseJsonBodyWithLimit } from '@/lib/security/rate-limit';

const ALLOWED_PORTFOLIO_MODES = new Set([
  'showcase_10_projects',
  'coming_soon_empty_state',
]);

function isSafeHttpUrl(val: unknown): string | null {
  if (typeof val !== 'string' || !val.trim()) return null;
  const trimmed = val.trim().slice(0, 500);
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return null;
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const [projects, settings] = await Promise.all([
      getPortfolioProjects(false),
      getSiteSettings(),
    ]);
    return NextResponse.json(
      { projects, settings },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: unknown) {
    console.error('[API /admin/projects GET Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const parsedBody = await parseJsonBodyWithLimit(request, 64 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const { project, settings } = parsedBody.data;

    let updatedSettings = null;
    if (settings && typeof settings === 'object' && !Array.isArray(settings)) {
      const rawSettings = settings as Record<string, unknown>;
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

    let savedProject = null;
    if (project && typeof project === 'object' && !Array.isArray(project)) {
      const raw = project as Record<string, unknown>;
      const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 255) : '';
      const slug = typeof raw.slug === 'string' ? raw.slug.trim().toLowerCase().slice(0, 128) : '';

      if (!title || !slug || !/^[a-z0-9-]+$/.test(slug)) {
        return NextResponse.json(
          { error: 'Valid project title and URL-safe slug ([a-z0-9-]) are required' },
          { status: 400 }
        );
      }

      const sanitizedProject: NewPortfolioProject = {
        id:
          typeof raw.id === 'string' && raw.id.trim().length > 0
            ? raw.id.trim().slice(0, 128)
            : crypto.randomUUID(),
        slug,
        indexNumber:
          typeof raw.indexNumber === 'number' && Number.isFinite(raw.indexNumber) && raw.indexNumber >= 0
            ? Math.round(raw.indexNumber)
            : 1,
        title,
        industry:
          typeof raw.industry === 'string'
            ? raw.industry.trim().slice(0, 128)
            : 'Systems Engineering',
        category:
          typeof raw.category === 'string'
            ? raw.category.trim().slice(0, 128)
            : 'Governed AI & Autonomous Agents',
        summary: typeof raw.summary === 'string' ? raw.summary.trim().slice(0, 2000) : '',
        problem: typeof raw.problem === 'string' ? raw.problem.trim().slice(0, 4000) : '',
        solution: typeof raw.solution === 'string' ? raw.solution.trim().slice(0, 4000) : '',
        architectureNodesJson: Array.isArray(raw.architectureNodesJson)
          ? raw.architectureNodesJson.slice(0, 20)
          : [],
        stackTags: Array.isArray(raw.stackTags)
          ? raw.stackTags
              .filter((t): t is string => typeof t === 'string')
              .map((t) => t.trim().slice(0, 64))
              .slice(0, 30)
          : [],
        keyFeatures: Array.isArray(raw.keyFeatures)
          ? raw.keyFeatures
              .filter((f): f is string => typeof f === 'string')
              .map((f) => f.trim().slice(0, 300))
              .slice(0, 30)
          : [],
        outcomesSummary:
          typeof raw.outcomesSummary === 'string'
            ? raw.outcomesSummary.trim().slice(0, 1000)
            : '',
        liveUrl: isSafeHttpUrl(raw.liveUrl),
        repoUrl: isSafeHttpUrl(raw.repoUrl),
        isPublished: typeof raw.isPublished === 'boolean' ? raw.isPublished : true,
      };

      savedProject = await upsertPortfolioProject(sanitizedProject);
    }

    return NextResponse.json({
      success: true,
      project: savedProject,
      settings: updatedSettings,
    });
  } catch (err: unknown) {
    console.error('[API /admin/projects POST Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const parsedBody = await parseJsonBodyWithLimit(request, 64 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const { id } = parsedBody.data;
    if (!id || typeof id !== 'string' || id.trim().length === 0 || id.length > 128) {
      return NextResponse.json({ error: 'Valid project id is required' }, { status: 400 });
    }

    const deleted = await deletePortfolioProject(id.trim());
    return NextResponse.json({ success: deleted });
  } catch (err: unknown) {
    console.error('[API /admin/projects DELETE Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
