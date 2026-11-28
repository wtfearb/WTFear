import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  constantTimeEqual,
  createAdminToken,
  getAdminPassword,
  getAdminSecret,
  verifyAdminToken,
} from '@/lib/auth/admin-auth';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBodyWithLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const isAuthenticated = await verifyAdminToken(token);

    return NextResponse.json(
      {
        ok: isAuthenticated,
        authenticated: isAuthenticated,
      },
      {
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      }
    );
  } catch (err: unknown) {
    console.error('[API /admin/auth GET Error]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const parsedBody = await parseJsonBodyWithLimit(request, 16 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const { password, action } = parsedBody.data;

    if (action === 'logout') {
      const response = NextResponse.json({
        ok: true,
        success: true,
        message: 'Logged out successfully',
      });
      response.cookies.delete(ADMIN_COOKIE_NAME);
      return response;
    }

    // Strict per-IP rate limiting: max 5 login attempts per 15 minutes
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(
      `admin_auth:${clientIp}`,
      5,
      15 * 60 * 1000
    );
    if (!rateCheck.allowed) {
      return rateLimitExceededResponse(rateCheck.retryAfterSec);
    }

    const expectedPassword = getAdminPassword();
    const adminSecret = getAdminSecret();
    if (!expectedPassword || !adminSecret) {
      return NextResponse.json(
        { ok: false, error: 'Admin authentication is not configured' },
        { status: 503 }
      );
    }

    if (
      typeof password !== 'string' ||
      password.length > 256 ||
      !constantTimeEqual(password.trim(), expectedPassword)
    ) {
      return NextResponse.json(
        { ok: false, error: 'Invalid password. Access denied.' },
        { status: 401 }
      );
    }

    const token = await createAdminToken();
    const response = NextResponse.json({
      ok: true,
      success: true,
      message: 'Admin authentication verified',
    });

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (err: unknown) {
    console.error('[API /admin/auth POST Error]', err);
    return NextResponse.json(
      { ok: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(): Promise<NextResponse> {
  const response = NextResponse.json({
    ok: true,
    success: true,
    message: 'Logged out',
  });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
