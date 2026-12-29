import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ShareCard } from '@/lib/og/ShareCard';
import { OG_ALLOWLIST } from '@/lib/og/og-registry';
import { findSharp } from '@/lib/pictures';
import { ImageResponse } from 'next/og';

// Every share image is drawn once, during the build.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams(): { file: string }[] {
  return Object.keys(OG_ALLOWLIST).map((slug) => ({ file: `${slug}.jpg` }));
}

const font = (name: string) => readFileSync(join(process.cwd(), 'src/lib/og/fonts', `${name}.ttf`));

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ file: string }> }
): Promise<Response> {
  const card = OG_ALLOWLIST[(await params).file.replace(/\.jpg$/, '')];
  const sharp = findSharp(process.cwd());
  const photo = card.photo
    ? await sharp(readFileSync(join(process.cwd(), 'public', card.photo)))
        .resize({
          // The shape of the card's picture. The list on FoodLeads' screen starts at the left edge.
          width: 922,
          height: 900,
          fit: 'cover',
          position: card.look === 'leads' ? 'left' : 'centre',
        })
        .jpeg({ quality: 90 })
        .toBuffer()
    : undefined;
  const drawn = new ImageResponse(
    <ShareCard
      card={card}
      photo={photo ? `data:image/jpeg;base64,${photo.toString('base64')}` : undefined}
    />,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Display', data: font('InterTight-ExtraBold'), weight: 800, style: 'normal' },
        { name: 'Display', data: font('InterTight-Medium'), weight: 500, style: 'normal' },
        { name: 'Serif', data: font('InstrumentSerif-Italic'), weight: 400, style: 'italic' },
      ],
    }
  );
  // A photo as PNG would be too heavy for WhatsApp, so all of them are JPEG.
  const jpeg = await sharp(Buffer.from(await drawn.arrayBuffer()))
    .jpeg({ quality: 84 })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800',
    },
  });
}
