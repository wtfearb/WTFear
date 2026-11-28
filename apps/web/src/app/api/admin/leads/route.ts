import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAuditLeads, updateAuditLead, deleteAuditLead } from '@/lib/db';
import { requireAdminAuth } from '@/lib/auth/admin-auth';
import { parseJsonBodyWithLimit } from '@/lib/security/rate-limit';

const ALLOWED_LEAD_STATUSES = new Set([
  'new',
  'reviewed',
  'scheduled',
  'archived',
]);

export async function GET(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const leads = await getAuditLeads(100);
    return NextResponse.json(
      { leads },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: unknown) {
    console.error('[API /admin/leads GET Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest): Promise<NextResponse> {
  const authError = await requireAdminAuth(request);
  if (authError) return authError;

  try {
    const parsedBody = await parseJsonBodyWithLimit(request, 64 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const { id, status, adminNotes } = parsedBody.data;

    if (!id || typeof id !== 'string' || id.trim().length === 0 || id.length > 128) {
      return NextResponse.json({ error: 'Valid lead id is required' }, { status: 400 });
    }

    const sanitizedPatch: { status?: string; adminNotes?: string } = {};

    if (status !== undefined) {
      if (typeof status !== 'string') {
        return NextResponse.json({ error: 'Invalid status value' }, { status: 400 });
      }
      const normalizedStatus = status.trim().toLowerCase();
      if (!ALLOWED_LEAD_STATUSES.has(normalizedStatus)) {
        return NextResponse.json(
          { error: 'Status must be one of: new, reviewed, scheduled, archived' },
          { status: 400 }
        );
      }
      sanitizedPatch.status = normalizedStatus;
    }

    if (adminNotes !== undefined) {
      if (adminNotes !== null && typeof adminNotes !== 'string') {
        return NextResponse.json({ error: 'Invalid adminNotes format' }, { status: 400 });
      }
      if (typeof adminNotes === 'string' && adminNotes.length > 2000) {
        return NextResponse.json(
          { error: 'adminNotes cannot exceed 2000 characters' },
          { status: 400 }
        );
      }
      sanitizedPatch.adminNotes = adminNotes === null ? '' : adminNotes.trim();
    }

    if (Object.keys(sanitizedPatch).length === 0) {
      return NextResponse.json({ error: 'No valid fields provided for update' }, { status: 400 });
    }

    const updated = await updateAuditLead(id.trim(), sanitizedPatch);
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (err: unknown) {
    console.error('[API /admin/leads PATCH Error]', err);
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
      return NextResponse.json({ error: 'Valid lead id is required' }, { status: 400 });
    }

    const deleted = await deleteAuditLead(id.trim());
    return NextResponse.json({ success: deleted });
  } catch (err: unknown) {
    console.error('[API /admin/leads DELETE Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
