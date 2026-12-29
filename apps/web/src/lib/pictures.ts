import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';

/** Every width a picture is made in. Small ones first: icons, then screens. */
export const WIDTHS = [96, 192, 384, 640, 828, 1200, 1600] as const;
const RECIPE = 'webp76-avif56-1';
const FOLDERS = ['work', 'images'];

/** Public paths of the pictures the site shows. Animations are served as they are. */
export function sources(root: string): string[] {
  const pub = join(root, 'public');
  return FOLDERS.filter((d) => existsSync(join(pub, d)))
    .flatMap((d) =>
      readdirSync(join(pub, d), { recursive: true, encoding: 'utf8' }).map(
        (f) => `/${d}/${f.replaceAll('\\', '/')}`
      )
    )
    .filter((f) => /\.(webp|png|jpe?g)$/.test(f))
    .sort();
}

/** One short code for all pictures and animations together. */
export function version(root: string): string {
  const h = createHash('sha256').update(RECIPE + WIDTHS.join());
  const motion = join(root, 'public/work/motion');
  const loops = readdirSync(motion).filter((f) => f.endsWith('.avif'));
  for (const f of [...sources(root), ...loops.sort().map((f) => `/work/motion/${f}`)])
    h.update(f).update(readFileSync(join(root, 'public', f)));
  return h.digest('hex').slice(0, 10);
}

interface Sharp {
  resize(o: {
    width: number;
    height?: number;
    fit?: 'cover';
    position?: string;
    withoutEnlargement?: boolean;
  }): Sharp;
  webp(o: { quality: number; effort: number }): Sharp;
  avif(o: { quality: number; effort: number }): Sharp;
  jpeg(o: { quality: number }): Sharp;
  toBuffer(): Promise<Buffer>;
}

/**
 * sharp comes with Next.js itself, so it is found from there. `getBuiltinModule` keeps the bundler
 * from replacing createRequire in the route that draws the share images.
 */
export function findSharp(root: string): (b: Buffer) => Sharp {
  const { createRequire } = process.getBuiltinModule('node:module');
  const from = createRequire(join(root, 'package.json'));
  return createRequire(from.resolve('next/package.json'))('sharp');
}

/** Makes the missing sizes. Finished ones are kept in .next/cache, which survives between builds. */
export async function makePictures(root: string): Promise<number> {
  const sharp = findSharp(root);
  const cache = join(root, '.next/cache/pics');
  mkdirSync(cache, { recursive: true });
  const put = (file: string, data: Buffer) => {
    mkdirSync(dirname(file), { recursive: true });
    const part = `${file}.${process.pid}`;
    writeFileSync(part, data);
    renameSync(part, file);
  };
  const jobs = sources(root).flatMap((src) => {
    const raw = readFileSync(join(root, 'public', src));
    const id = createHash('sha256').update(RECIPE).update(raw).digest('hex').slice(0, 20);
    return WIDTHS.flatMap((width) =>
      (['webp', 'avif'] as const).map((type) => async () => {
        const kept = join(cache, `${id}-${width}.${type}`);
        if (!existsSync(kept)) {
          const small = sharp(raw).resize({ width, withoutEnlargement: true });
          const out =
            type === 'avif'
              ? small.avif({ quality: 56, effort: 4 })
              : small.webp({ quality: 76, effort: 5 });
          put(kept, await out.toBuffer());
        }
        put(join(root, 'public/pics', src, `${width}.${type}`), readFileSync(kept));
      })
    );
  });
  const count = jobs.length;
  await Promise.all(
    Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
      for (let job = jobs.pop(); job; job = jobs.pop()) await job();
    })
  );
  return count;
}
