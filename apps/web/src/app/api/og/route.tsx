import { resolveOgCard, shareImage } from '@/lib/og/og-registry';
import { type NextRequest, NextResponse } from 'next/server';

/** Links shared before 2026-12-29 ask here. They get the ready-made picture; unknown names get Home's. */
export function GET(req: NextRequest): NextResponse {
  const { slug } = resolveOgCard(req.nextUrl.searchParams.get('slug'));
  return NextResponse.redirect(new URL(shareImage(slug), req.nextUrl), 308);
}
