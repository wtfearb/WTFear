/**
 * Where a picture of a given width lives. The files are made at build time (lib/pictures.ts), so a
 * visitor never waits for one to be resized. `PICS_V` changes when any picture changes.
 */
export default function pictureLoader({ src, width }: { src: string; width: number }): string {
  return `/pics${src}/${width}.webp?v=${process.env.PICS_V ?? 'dev'}`;
}
